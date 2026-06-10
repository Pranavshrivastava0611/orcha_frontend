'use client'

import React, { useState } from 'react'
import {
    Brain, Info, Save, Loader2, Database, BarChart3, Trash2
} from 'lucide-react'
import { Switch } from '@/components/ui/switch'
import { Agent } from '@/types'
import { useUpdateAgent } from '@/hooks/useAgents'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

export function MemoryPanel({ agent }: { agent: Agent }) {
    const [windowSize, setWindowSize] = useState(agent.memory?.windowSize || 10)
    const [persistPerUser, setPersistPerUser] = useState(agent.memory?.persistPerUser || false)
    const [vectorEnabled, setVectorEnabled] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const updateAgent = useUpdateAgent(agent.id)

    const handleSave = async () => {
        setIsSaving(true)
        try {
            await updateAgent.mutateAsync({ memory: { windowSize, persistPerUser } })
            toast.success('Memory settings updated')
        } catch { toast.error('Failed to update memory') }
        finally { setIsSaving(false) }
    }

    return (
        <div className="space-y-10 max-w-3xl">
            {/* Header */}
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/15 flex items-center justify-center">
                    <Brain size={22} className="text-violet-400" />
                </div>
                <div>
                    <h3 className="text-lg font-display font-bold text-text-primary">Memory</h3>
                    <p className="text-sm text-text-muted">Control how your agent remembers past interactions.</p>
                </div>
            </div>

            {/* Conversation Window */}
            <section className="surface-card p-6 space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <label className="text-sm font-semibold text-text-primary">Conversation Window</label>
                        <p className="text-xs text-text-muted mt-0.5">Number of messages in the agent&apos;s active context.</p>
                    </div>
                    <input
                        type="number"
                        value={windowSize}
                        onChange={(e) => setWindowSize(Math.min(100, Math.max(1, parseInt(e.target.value) || 1)))}
                        className="w-16 h-10 bg-bg-elevated border border-border-primary rounded-lg text-center font-mono font-bold text-accent-indigo focus:outline-none focus:border-accent-indigo/40 transition-colors"
                    />
                </div>

                <div>
                    <input
                        type="range"
                        min="1" max="50" step="1"
                        value={windowSize}
                        onChange={(e) => setWindowSize(parseInt(e.target.value))}
                        className="w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-accent-indigo"
                        style={{ background: `linear-gradient(to right, #6366F1 ${(windowSize - 1) / 49 * 100}%, #1E2028 0%)` }}
                    />
                    <div className="flex justify-between text-[9px] text-text-disabled font-medium mt-2 px-0.5">
                        <span>1 msg</span>
                        <span>25 msgs</span>
                        <span>50 msgs</span>
                    </div>
                </div>

                {/* Visual */}
                <div className="flex items-center gap-1 px-1">
                    {Array.from({ length: Math.min(windowSize, 20) }).map((_, i) => (
                        <div key={i} className="w-3 h-5 rounded-sm bg-accent-indigo/20 border border-accent-indigo/30" />
                    ))}
                    {windowSize > 20 && <span className="text-[10px] text-text-disabled ml-1">+{windowSize - 20} more</span>}
                </div>

                <div className="p-3 bg-accent-indigo/5 border border-accent-indigo/10 rounded-lg flex items-center gap-3">
                    <Info size={14} className="text-accent-indigo shrink-0" />
                    <p className="text-[11px] text-accent-indigo/80 leading-relaxed">
                        Larger windows = more context but higher token usage and latency.
                    </p>
                </div>
            </section>

            {/* Persistent Memory */}
            <section className="surface-card p-6">
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2">
                            <label className="text-sm font-semibold text-text-primary">Persistent User Memory</label>
                            {persistPerUser && (
                                <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-accent-emerald/10 text-accent-emerald font-semibold uppercase">On</span>
                            )}
                        </div>
                        <p className="text-xs text-text-muted max-w-sm">Agent recalls past conversations with the same user across sessions.</p>
                    </div>
                    <Switch checked={persistPerUser} onCheckedChange={setPersistPerUser} className="data-[state=checked]:bg-accent-indigo" />
                </div>
            </section>

            {/* Vector Memory */}
            <section className="surface-card p-6 space-y-5">
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2">
                            <label className="text-sm font-semibold text-text-primary">Vector Memory (Long-term)</label>
                            <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-violet-500/10 text-violet-400 font-semibold uppercase">Beta</span>
                        </div>
                        <p className="text-xs text-text-muted max-w-sm">Semantic search over conversation history using pgvector embeddings.</p>
                    </div>
                    <Switch checked={vectorEnabled} onCheckedChange={setVectorEnabled} className="data-[state=checked]:bg-violet-500" />
                </div>

                {vectorEnabled && (
                    <div className="space-y-4 pt-2 border-t border-border-primary">
                        <div className="grid grid-cols-3 gap-3">
                            <div className="p-3 rounded-lg bg-white/[0.02] border border-border-primary text-center">
                                <p className="label-xs mb-1">Documents</p>
                                <p className="text-lg font-mono font-bold text-text-primary">0</p>
                            </div>
                            <div className="p-3 rounded-lg bg-white/[0.02] border border-border-primary text-center">
                                <p className="label-xs mb-1">Queries</p>
                                <p className="text-lg font-mono font-bold text-text-primary">0</p>
                            </div>
                            <div className="p-3 rounded-lg bg-white/[0.02] border border-border-primary text-center">
                                <p className="label-xs mb-1">Threshold</p>
                                <p className="text-lg font-mono font-bold text-text-primary">0.75</p>
                            </div>
                        </div>
                        <button className="text-[11px] text-accent-red font-medium flex items-center gap-1.5 hover:text-accent-red/80 transition-colors">
                            <Trash2 size={12} />
                            Clear all memory
                        </button>
                    </div>
                )}
            </section>

            {/* Save */}
            <div className="flex justify-end">
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex items-center gap-2 bg-accent-indigo hover:bg-accent-indigo/90 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-all shadow-lg shadow-accent-indigo/20 active:scale-95 disabled:opacity-50"
                >
                    {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save size={16} />}
                    Save Changes
                </button>
            </div>
        </div>
    )
}
