'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Zap, Clock, Globe, Copy, Check, Trash2, Loader2
} from 'lucide-react'
import {
    Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Agent } from '@/types'
import { useUpdateAgent, usePublishAgent } from '@/hooks/useAgents'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

export function TriggersPanel({ agent }: { agent: Agent }) {
    const [selectedTab, setSelectedTab] = useState<'schedule' | 'webhook' | 'event' | null>(null)
    const [copied, setCopied] = useState(false)
    const updateAgent = useUpdateAgent(agent.id)
    const publishAgent = usePublishAgent(agent.id)

    const handleCopy = () => {
        navigator.clipboard.writeText(`https://api.orcha.ai/v1/webhook/${agent.id}`)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
        toast.success('Webhook URL copied')
    }

    const handleScheduleSave = async (interval: string) => {
        try {
            await updateAgent.mutateAsync({ type: 'scheduled', interval })
            await publishAgent.mutateAsync()
            toast.success(`Schedule set: ${interval}`)
        } catch (e: any) {
            toast.error(e?.response?.data?.error || 'Failed to update schedule')
        }
    }

    const handleRemoveTrigger = async () => {
        try {
            await updateAgent.mutateAsync({ type: 'chat', interval: undefined })
            toast.success('Trigger removed')
        } catch { toast.error('Failed to remove trigger') }
    }

    const triggers = [
        { id: 'schedule' as const, label: 'Schedule', desc: 'Run at intervals or specific times', icon: Clock, color: 'accent-indigo', enabled: true },
        { id: 'webhook' as const, label: 'Webhook', desc: 'Trigger via HTTP POST request', icon: Globe, color: 'violet-400', enabled: true, soon: true },
        { id: 'event' as const, label: 'Event', desc: 'React to emails, messages, or other agents', icon: Zap, color: 'cyan-400', enabled: false, soon: true },
    ]

    return (
        <div className="space-y-10">
            {/* Header */}
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent-indigo/10 border border-accent-indigo/15 flex items-center justify-center">
                    <Zap size={22} className="text-accent-indigo" />
                </div>
                <div>
                    <h3 className="text-lg font-display font-bold text-text-primary">Triggers</h3>
                    <p className="text-sm text-text-muted">Choose how this agent should be activated.</p>
                </div>
            </div>

            {/* Trigger type cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {triggers.map(t => (
                    <button
                        key={t.id}
                        onClick={() => t.enabled ? setSelectedTab(t.id) : toast.info(`${t.label} triggers coming in Phase 3`)}
                        className={cn(
                            "surface-card p-5 flex flex-col items-center text-center transition-all relative overflow-hidden group",
                            selectedTab === t.id ? 'border-accent-indigo/40 bg-accent-indigo/5' : 'hover:bg-bg-elevated',
                            !t.enabled && 'opacity-40 cursor-not-allowed'
                        )}
                    >
                        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110", `bg-${t.color}/10 text-${t.color}`)}>
                            <t.icon size={24} />
                        </div>
                        <h4 className="text-sm font-semibold text-text-primary mb-1">{t.label}</h4>
                        <p className="text-[10px] text-text-muted">{t.desc}</p>
                        {t.soon && (
                            <span className="absolute top-2 right-2 text-[8px] bg-white/5 text-text-disabled uppercase font-semibold py-0.5 px-1.5 rounded tracking-wider">Soon</span>
                        )}
                    </button>
                ))}
            </div>

            {/* Config panel */}
            <AnimatePresence mode="wait">
                {selectedTab === 'schedule' && (
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="surface-card p-6 space-y-5"
                    >
                        <h4 className="text-sm font-semibold text-text-primary flex items-center gap-2">
                            <Clock size={16} className="text-accent-indigo" />
                            Configure Schedule
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="label-xs">Run Interval</label>
                                <Select onValueChange={handleScheduleSave} defaultValue={agent.interval}>
                                    <SelectTrigger className="h-11 bg-bg-elevated border-border-primary rounded-lg">
                                        <SelectValue placeholder="Select interval" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-bg-elevated border-border-primary text-text-primary">
                                        {[
                                            { v: 'every 30 seconds', l: 'Every 30 seconds (testing)' },
                                            { v: 'every 1 minute', l: 'Every 1 minute' },
                                            { v: 'every 5 minutes', l: 'Every 5 minutes' },
                                            { v: 'every 15 minutes', l: 'Every 15 minutes' },
                                            { v: 'every 30 minutes', l: 'Every 30 minutes' },
                                            { v: 'every 1 hour', l: 'Every 1 hour' },
                                            { v: 'every 6 hours', l: 'Every 6 hours' },
                                            { v: 'every 12 hours', l: 'Every 12 hours' },
                                            { v: 'every day', l: 'Daily' },
                                        ].map(i => (
                                            <SelectItem key={i.v} value={i.v}>{i.l}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex items-center gap-4 bg-white/[0.02] p-4 rounded-xl border border-border-primary">
                                <div className="flex-1 text-sm font-medium text-text-secondary">Enable trigger</div>
                                <Switch checked={agent.type === 'scheduled'} className="data-[state=checked]:bg-accent-indigo" />
                            </div>
                        </div>
                    </motion.div>
                )}

                {selectedTab === 'webhook' && (
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="surface-card p-6 space-y-4"
                    >
                        <h4 className="text-sm font-semibold text-text-primary flex items-center gap-2">
                            <Globe size={16} className="text-violet-400" />
                            Webhook Endpoint
                        </h4>
                        <p className="text-[12px] text-text-muted">POST to this URL to trigger your agent.</p>
                        <div className="flex gap-2">
                            <div className="flex-1 bg-bg-elevated border border-border-primary rounded-lg px-4 py-2.5 font-mono text-[12px] text-text-muted truncate">
                                https://api.orcha.ai/v1/webhook/{agent.id}
                            </div>
                            <button onClick={handleCopy} className="px-4 rounded-lg bg-violet-600 hover:bg-violet-500 text-white transition-all active:scale-95">
                                {copied ? <Check size={16} /> : <Copy size={16} />}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Active triggers */}
            <section>
                <h4 className="label-xs text-text-disabled mb-4">Active Triggers</h4>
                {agent.type === 'scheduled' ? (
                    <div className="surface-card p-4 flex items-center justify-between border-accent-indigo/20 group">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-accent-indigo/10 flex items-center justify-center text-accent-indigo">
                                <Clock size={16} />
                            </div>
                            <div>
                                <h5 className="text-sm font-semibold text-text-primary">Schedule: {agent.interval || 'Every 1 hour'}</h5>
                                <div className="flex items-center gap-2 mt-0.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald status-pulse" />
                                    <span className="text-[10px] text-accent-emerald font-semibold">Active</span>
                                </div>
                            </div>
                        </div>
                        <button onClick={handleRemoveTrigger} className="p-2 rounded-md text-text-disabled hover:text-accent-red hover:bg-accent-red/10 transition-all opacity-0 group-hover:opacity-100">
                            <Trash2 size={14} />
                        </button>
                    </div>
                ) : (
                    <div className="surface-card p-12 flex flex-col items-center text-center">
                        <Zap size={28} className="text-text-disabled mb-3" />
                        <h5 className="text-sm font-semibold text-text-primary mb-1">No triggers enabled</h5>
                        <p className="text-xs text-text-muted">Set up a trigger to run this agent automatically.</p>
                    </div>
                )}
            </section>
        </div>
    )
}
