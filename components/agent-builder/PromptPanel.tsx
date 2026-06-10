'use client'

import React, { useState, useCallback, useEffect } from 'react'
import { Bot, Sparkles, ChevronDown, Loader2, Check, Save, Thermometer, Type, FileCode } from 'lucide-react'
import { Agent } from '@/types'
import { useUpdateAgent } from '@/hooks/useAgents'
import { toast } from 'sonner'
import debounce from 'lodash/debounce'
import Editor from '@monaco-editor/react'
import { cn } from '@/lib/utils'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'

export function PromptPanel({ agent }: { agent: Agent }) {
    const [systemPrompt, setSystemPrompt] = useState(agent.systemPrompt || '')
    const [model, setModel] = useState(agent.model || 'gemini-3-flash-preview')
    const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle')
    const updateAgent = useUpdateAgent(agent.id)

    useEffect(() => {
        setSystemPrompt(agent.systemPrompt || '')
        setModel(agent.model || 'gemini-3-flash-preview')
    }, [agent])

    const debouncedSave = useCallback(
        debounce(async (prompt: string) => {
            setSaveState('saving')
            try {
                await updateAgent.mutateAsync({ systemPrompt: prompt })
                setSaveState('saved')
                setTimeout(() => setSaveState('idle'), 2500)
            } catch {
                toast.error('Failed to save prompt')
                setSaveState('idle')
            }
        }, 1500),
        [agent.id]
    )

    const handlePromptChange = (value: string | undefined) => {
        const v = value ?? ''
        setSystemPrompt(v)
        debouncedSave(v)
    }

    const handleModelChange = async (value: string) => {
        setModel(value)
        try {
            await updateAgent.mutateAsync({ model: value })
            toast.success('Model updated')
        } catch {
            toast.error('Failed to update model')
        }
    }

    const templates = [
        { name: 'Researcher', prompt: 'You are an expert research assistant. Analyze topics deeply, cite sources, and provide comprehensive yet concise answers.' },
        { name: 'Writer', prompt: 'You are a professional copywriter. Create engaging, clear, and compelling content tailored to the target audience.' },
        { name: 'Coder', prompt: 'You are a senior software engineer. Write clean, efficient, well-documented code. Explain your reasoning.' },
    ]

    const tokenEstimate = Math.ceil(systemPrompt.length / 4)

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent-indigo/10 border border-accent-indigo/15 flex items-center justify-center">
                    <FileCode size={22} className="text-accent-indigo" />
                </div>
                <div className="flex-1">
                    <h3 className="text-lg font-display font-bold text-text-primary">System Prompt</h3>
                    <p className="text-sm text-text-muted">Define your agent&apos;s behavior, personality, and capabilities.</p>
                </div>
                <div className="flex items-center gap-2">
                    {saveState === 'saving' && (
                        <span className="text-[10px] text-accent-amber font-mono flex items-center gap-1">
                            <Loader2 size={10} className="animate-spin" /> Saving...
                        </span>
                    )}
                    {saveState === 'saved' && (
                        <span className="text-[10px] text-accent-emerald font-mono flex items-center gap-1">
                            <Check size={10} /> Saved
                        </span>
                    )}
                </div>
            </div>

            {/* Split layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Editor (2/3) */}
                <div className="lg:col-span-2 space-y-3">
                    {/* Toolbar */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => toast.info('AI prompt refinement coming soon')}
                            className="text-[11px] px-3 py-1.5 rounded-lg bg-accent-indigo/10 text-accent-indigo hover:bg-accent-indigo/20 transition-all font-medium flex items-center gap-1.5"
                        >
                            <Sparkles size={12} />
                            AI Improve
                        </button>
                        {templates.map(t => (
                            <button
                                key={t.name}
                                onClick={() => handlePromptChange(t.prompt)}
                                className="text-[11px] px-3 py-1.5 rounded-lg bg-white/[0.03] border border-border-primary text-text-muted hover:text-text-primary hover:border-accent-indigo/20 transition-all font-medium"
                            >
                                {t.name}
                            </button>
                        ))}
                    </div>

                    {/* Monaco */}
                    <div className="border border-border-primary rounded-xl overflow-hidden shadow-xl">
                        <Editor
                            height="420px"
                            defaultLanguage="markdown"
                            value={systemPrompt}
                            onChange={handlePromptChange}
                            theme="vs-dark"
                            options={{
                                fontSize: 14,
                                lineHeight: 22,
                                minimap: { enabled: false },
                                padding: { top: 20, bottom: 20 },
                                scrollBeyondLastLine: false,
                                lineNumbers: 'on',
                                wordWrap: 'on',
                                glyphMargin: false,
                                folding: false,
                                lineDecorationsWidth: 0,
                                lineNumbersMinChars: 3,
                                renderLineHighlight: 'none',
                                scrollbar: { verticalScrollbarSize: 4, horizontalScrollbarSize: 4 },
                                overviewRulerBorder: false,
                                hideCursorInOverviewRuler: true,
                            }}
                        />
                    </div>

                    {/* Footer stats */}
                    <div className="flex items-center justify-between px-1">
                        <div className="flex items-center gap-4">
                            <span className="text-[10px] text-text-disabled font-mono">~{tokenEstimate} tokens</span>
                            <span className="text-[10px] text-text-disabled font-mono">{systemPrompt.length} chars</span>
                        </div>
                        <span className="text-[10px] text-text-disabled">Ctrl+Enter to force save</span>
                    </div>
                </div>

                {/* Config panel (1/3) */}
                <div className="space-y-6">
                    {/* Model */}
                    <div className="space-y-2">
                        <label className="label-xs">Model</label>
                        <Select value={model} onValueChange={handleModelChange}>
                            <SelectTrigger className="h-11 bg-bg-elevated border-border-primary rounded-lg text-sm">
                                <SelectValue placeholder="Select model" />
                            </SelectTrigger>
                            <SelectContent className="bg-bg-elevated border-border-primary text-text-primary">
                                <SelectItem value="gemini-3-flash-preview">
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-accent-emerald" />
                                        Gemini 3 Flash
                                        <span className="text-[9px] text-text-disabled ml-auto"> Fast</span>
                                    </div>
                                </SelectItem>
                                <SelectItem value="gemini-3.1-pro-preview">
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-accent-indigo" />
                                        Gemini 3.1 Pro
                                        <span className="text-[9px] text-text-disabled ml-auto">Quality</span>
                                    </div>
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Temperature */}
                    <div className="space-y-2">
                        <label className="label-xs flex items-center gap-1">
                            <Thermometer size={10} />
                            Temperature
                        </label>
                        <div className="flex items-center gap-3">
                            <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.1"
                                defaultValue="0.7"
                                className="flex-1 h-1.5 rounded-lg appearance-none cursor-pointer accent-accent-indigo"
                                style={{
                                    background: 'linear-gradient(to right, #6366F1 70%, #1E2028 0%)'
                                }}
                            />
                            <span className="text-xs font-mono text-text-secondary w-8 text-right">0.7</span>
                        </div>
                        <div className="flex justify-between text-[9px] text-text-disabled font-medium px-0.5">
                            <span>Precise</span>
                            <span>Creative</span>
                        </div>
                    </div>

                    {/* Max tokens */}
                    <div className="space-y-2">
                        <label className="label-xs flex items-center gap-1">
                            <Type size={10} />
                            Max Output Tokens
                        </label>
                        <input
                            type="number"
                            defaultValue={8192}
                            className="w-full h-10 px-3 rounded-lg bg-bg-elevated border border-border-primary text-sm font-mono text-text-primary focus:outline-none focus:border-accent-indigo/40 transition-colors"
                        />
                    </div>

                    {/* AI Generate section */}
                    <div className="pt-4 border-t border-border-primary space-y-3">
                        <label className="label-xs">Generate from description</label>
                        <textarea
                            placeholder="Describe what this agent should do..."
                            className="w-full h-20 px-3 py-2.5 rounded-lg bg-bg-elevated border border-border-primary text-sm text-text-primary placeholder:text-text-disabled focus:outline-none focus:border-accent-indigo/40 transition-colors resize-none leading-relaxed"
                        />
                        <button
                            onClick={() => toast.info('AI generation coming soon')}
                            className="w-full h-10 rounded-lg bg-accent-indigo/10 text-accent-indigo hover:bg-accent-indigo/20 text-sm font-medium transition-all flex items-center justify-center gap-2"
                        >
                            <Sparkles size={14} />
                            Generate with Gemini
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
