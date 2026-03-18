'use client'

import React, { useState, useEffect, useCallback } from 'react'
import {
    Sparkles,
    ChevronDown,
    FileText,
    Zap,
    Cpu,
    Loader2,
    CheckCircle2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubTrigger,
    DropdownMenuSubContent,
    DropdownMenuPortal
} from '@/components/ui/dropdown-menu'
import { Agent } from '@/types'
import { useUpdateAgent } from '@/hooks/useAgents'
import debounce from 'lodash/debounce'

export function PromptPanel({ agent }: { agent: Agent }) {
    const [systemPrompt, setSystemPrompt] = useState(agent.systemPrompt || '')
    const [isSaving, setIsSaving] = useState(false)
    const updateAgent = useUpdateAgent(agent.id)

    const debouncedUpdate = useCallback(
        debounce(async (newPrompt: string) => {
            setIsSaving(true)
            try {
                await updateAgent.mutateAsync({ systemPrompt: newPrompt })
            } finally {
                setIsSaving(false)
            }
        }, 1000),
        [agent.id]
    )

    useEffect(() => {
        setSystemPrompt(agent.systemPrompt || '')
    }, [agent.systemPrompt])

    const handlePromptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const val = e.target.value
        setSystemPrompt(val)
        debouncedUpdate(val)
    }

    const models = [
        {
            provider: 'Groq', models: [
                { id: 'openai/gpt-oss-120b', name: 'GPT-OSS 120B', speed: 'Ultimate', quality: 'Maximum' },
            ]
        }
    ]

    return (
        <div className="space-y-8 max-w-4xl">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/20 flex items-center justify-center">
                        <BotAvatar agentId={agent.id} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold">System prompt</h2>
                        <p className="text-gray-400 text-sm">Define your agent's personality and instructions.</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    {isSaving && (
                        <span className="text-[10px] text-gray-500 flex items-center gap-1">
                            <Loader2 size={10} className="animate-spin" />
                            Saving...
                        </span>
                    )}
                    {!isSaving && systemPrompt !== agent.systemPrompt && (
                        <span className="text-[10px] text-gray-500 flex items-center gap-1">
                            <CheckCircle2 size={10} className="text-emerald-500" />
                            Saved
                        </span>
                    )}
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
                {/* Model Selector - Disabled as only one model is available */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="bg-[#1a1a2e] border-[#2a2a4a] hover:bg-white/5 font-medium gap-2 px-4 shadow-xl cursor-default">
                            <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
                            <span>GPT-OSS 120B</span>
                            <ChevronDown size={14} className="text-gray-500" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-80 bg-[#1a1a2e] border-[#2a2a4a] text-white p-2" align="start">
                        {models.map((group) => (
                            <div key={group.provider}>
                                <DropdownMenuLabel className="text-[10px] uppercase tracking-widest text-gray-500 px-3 py-2">
                                    {group.provider}
                                </DropdownMenuLabel>
                                {group.models.map((m) => (
                                    <DropdownMenuItem
                                        key={m.id}
                                        className="rounded-lg focus:bg-white/5 cursor-pointer px-3 py-2.5 flex items-center justify-between"
                                    >
                                        <div className="flex flex-col">
                                            <span className="text-sm font-medium">{m.name}</span>
                                            <span className="text-[10px] text-gray-500">{m.quality} • {m.speed}</span>
                                        </div>
                                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                                    </DropdownMenuItem>
                                ))}
                            </div>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>

                <Button variant="outline" className="bg-transparent border-[#2a2a4a] hover:bg-white/5 gap-2 px-4 font-bold text-indigo-400">
                    <Sparkles size={16} />
                    Refine with AI
                </Button>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="bg-transparent border-[#2a2a4a] hover:bg-white/5 gap-2 px-4">
                            <FileText size={16} />
                            Prompt templates
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-64 bg-[#1a1a2e] border-[#2a2a4a] text-white p-1">
                        <DropdownMenuItem className="focus:bg-white/5 px-4 py-3 rounded-lg">Researcher template</DropdownMenuItem>
                        <DropdownMenuItem className="focus:bg-white/5 px-4 py-3 rounded-lg">Writer template</DropdownMenuItem>
                        <DropdownMenuItem className="focus:bg-white/5 px-4 py-3 rounded-lg">Coding assistant template</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            <div className="relative group">
                <Textarea
                    placeholder="Write instructions or '/' for tools and more..."
                    className="min-h-[400px] bg-[#1a1a2e]/50 border-[#2a2a4a] focus:border-indigo-500/50 rounded-2xl p-8 text-lg font-medium leading-relaxed resize-none shadow-2xl transition-all"
                    value={systemPrompt}
                    onChange={handlePromptChange}
                />
                <div className="absolute bottom-6 right-6 flex items-center gap-4 text-[10px] font-mono font-bold tracking-widest text-gray-600 uppercase">
                    <span>{Math.ceil(systemPrompt.length / 4)} TOKENS</span>
                    <span>{systemPrompt.length} CHARS</span>
                </div>
                <div className="mt-4 text-[11px] text-gray-600 font-medium flex justify-between px-2">
                    <span>Ctrl + Enter to force save</span>
                    <span className="text-gray-700 italic">"Instructions should be clear and concise."</span>
                </div>
            </div>
        </div>
    )
}

function BotAvatar({ agentId }: { agentId: string }) {
    const hash = agentId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    const colors = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444']
    const color = colors[hash % colors.length]

    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="6" width="20" height="14" rx="3" stroke={color} strokeWidth="2" />
            <path d="M12 6V3" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <circle cx="8" cy="13" r="2" fill={color} />
            <circle cx="16" cy="13" r="2" fill={color} />
            <path d="M10 17H14" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
    )
}
