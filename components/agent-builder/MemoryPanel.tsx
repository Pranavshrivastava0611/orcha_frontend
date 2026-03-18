'use client'

import React, { useState } from 'react'
import {
    Brain,
    Settings2,
    Power,
    Info,
    CheckCircle2,
    AlertCircle,
    Save,
    Loader2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Agent } from '@/types'
import { useUpdateAgent } from '@/hooks/useAgents'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'

export function MemoryPanel({ agent }: { agent: Agent }) {
    const [windowSize, setWindowSize] = useState(agent.memory?.windowSize || 10)
    const [persistPerUser, setPersistPerUser] = useState(agent.memory?.persistPerUser || false)
    const [isSaving, setIsSaving] = useState(false)
    const updateAgent = useUpdateAgent(agent.id)

    const handleSave = async () => {
        setIsSaving(true)
        try {
            await updateAgent.mutateAsync({
                memory: { windowSize, persistPerUser }
            })
            toast.success('Memory settings updated')
        } catch (e) {
            toast.error('Failed to update memory')
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <div className="space-y-12 max-w-2xl px-4 sm:px-0">
            <section className="space-y-8">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-violet-600/20 border border-violet-500/20 flex items-center justify-center text-violet-400">
                        <Brain size={24} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold">Memory & Context</h3>
                        <p className="text-gray-400 text-sm">Control how your agent remembers past interactions.</p>
                    </div>
                </div>

                <div className="p-8 bg-[#1a1a2e] border border-[#2a2a4a] rounded-2xl relative overflow-hidden group">
                    {/* Background design */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-[60px] rounded-full" />

                    <div className="space-y-10 relative z-10">
                        {/* Window Size */}
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <label className="text-sm font-bold text-gray-200">Conversation window</label>
                                    <p className="text-xs text-gray-500">Number of messages the agent considers as current context.</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        value={windowSize}
                                        onChange={(e) => setWindowSize(Math.min(100, Math.max(1, parseInt(e.target.value) || 1)))}
                                        className="w-16 h-10 bg-[#0f0f1a] border border-[#2a2a4a] rounded-lg text-center font-mono font-bold text-indigo-400 focus:outline-none focus:border-indigo-500 transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="relative pt-6">
                                <input
                                    type="range"
                                    min="5"
                                    max="100"
                                    step="5"
                                    value={windowSize}
                                    onChange={(e) => setWindowSize(parseInt(e.target.value))}
                                    className="w-full h-1.5 bg-[#0f0f1a] rounded-lg appearance-none cursor-pointer accent-indigo-500"
                                    style={{
                                        background: `linear-gradient(to right, #6366f1 ${(windowSize - 5) / 95 * 100}%, #0f0f1a 0%)`
                                    }}
                                />
                                <div className="flex justify-between text-[10px] text-gray-600 font-bold uppercase mt-2 px-1">
                                    <span>5 Turns</span>
                                    <span>50 Turns</span>
                                    <span>100 Turns</span>
                                </div>
                            </div>

                            <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-xl flex items-center gap-3">
                                <Info size={16} className="text-indigo-400" />
                                <p className="text-[11px] text-indigo-400/80 leading-relaxed font-medium">Longer memory spans provide more context but may increase token usage and response latency.</p>
                            </div>
                        </div>

                        <div className="h-px bg-[#2a2a4a]" />

                        {/* Persistent Memory */}
                        <div className="flex items-center justify-between p-2">
                            <div className="space-y-1 max-w-[80%]">
                                <div className="flex items-center gap-2">
                                    <label className="text-sm font-bold text-gray-200">Persistent user memory</label>
                                    {persistPerUser && (
                                        <Badge className="bg-emerald-500/10 text-emerald-400 border-0 text-[9px] uppercase font-bold py-0 h-4">ENABLED</Badge>
                                    )}
                                </div>
                                <p className="text-xs text-gray-500 leading-relaxed">Agent recalls previous conversations with the same user across different sessions and triggers.</p>
                            </div>
                            <Switch
                                checked={persistPerUser}
                                onCheckedChange={setPersistPerUser}
                                className="data-[state=checked]:bg-indigo-500"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-end">
                    <Button
                        className={`bg-indigo-600 hover:bg-indigo-700 font-bold px-8 h-12 rounded-xl shadow-xl shadow-indigo-600/10 gap-2 transition-all min-w-[200px] ${isSaving ? 'scale-95 opacity-80' : ''}`}
                        onClick={handleSave}
                        disabled={isSaving}
                    >
                        {isSaving ? <Loader2 className="animate-spin w-5 h-5" /> : <Save size={18} />}
                        Update memory settings
                    </Button>
                </div>
            </section>

            <section className="p-8 border border-dashed border-[#2a2a4a] rounded-2xl bg-white/5 relative">
                <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-violet-600/10 text-violet-400">
                        <AlertCircle size={24} />
                    </div>
                    <div className="space-y-2">
                        <h4 className="font-bold text-gray-200">Advanced Long-term Memory</h4>
                        <p className="text-xs text-gray-500 leading-relaxed max-w-sm">We're building vector-based persistent storage to allow agents to remember facts indefinitely across all users and time. Stay tuned for Phase 3.</p>
                        <Button variant="link" className="p-0 text-violet-400 text-xs h-auto font-bold uppercase tracking-widest">Read roadmap</Button>
                    </div>
                </div>
            </section>
        </div>
    )
}
