'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Zap,
    Clock,
    Globe,
    Mail,
    Calendar,
    Copy,
    Check,
    Trash2,
    Power,
    ChevronRight,
    Loader2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Agent } from '@/types'
import { useUpdateAgent, usePublishAgent } from '@/hooks/useAgents'
import { toast } from 'sonner'

export function TriggersPanel({ agent }: { agent: Agent }) {
    const [selectedTab, setSelectedTab] = useState<'schedule' | 'webhook' | 'event' | null>(null)
    const [copied, setCopied] = useState(false)
    const updateAgent = useUpdateAgent(agent.id)
    const publishAgent = usePublishAgent(agent.id)

    const handleCopy = () => {
        navigator.clipboard.writeText(`https://api.agentos.ai/v1/webhook/${agent.id}`)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
        toast.success('Webhook URL copied')
    }

    const handleScheduleSave = async (interval: string) => {
        try {
            await updateAgent.mutateAsync({ type: 'scheduled', interval })
            if (agent.status === 'draft') {
                await publishAgent.mutateAsync()
            }
            toast.success('Schedule updated')
        } catch (e) {
            toast.error('Failed to update schedule')
        }
    }

    const handleRemoveTrigger = async () => {
        try {
            await updateAgent.mutateAsync({ type: 'chat', interval: undefined })
            toast.success('Trigger removed')
        } catch (e) {
            toast.error('Failed to remove trigger')
        }
    }

    return (
        <div className="space-y-12">
            <section>
                <div className="mb-8 text-center sm:text-left">
                    <h3 className="text-xl font-bold mb-2">Automated triggers</h3>
                    <p className="text-gray-400 text-sm">Choose how this agent should be triggered to run.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Schedule Card */}
                    <button
                        onClick={() => setSelectedTab('schedule')}
                        className={`p-6 bg-[#1a1a2e] border rounded-2xl flex flex-col items-center transition-all group ${selectedTab === 'schedule' ? 'border-indigo-500 shadow-2xl shadow-indigo-600/10' : 'border-[#2a2a4a] hover:bg-[#1f1f3a]'
                            }`}
                    >
                        <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                            <Clock size={32} />
                        </div>
                        <h4 className="font-bold mb-2">Schedule</h4>
                        <p className="text-xs text-gray-500 text-center">Run at specific times or intervals auto-pilot.</p>
                    </button>

                    {/* Webhook Card */}
                    <button
                        onClick={() => setSelectedTab('webhook')}
                        className={`p-6 bg-[#1a1a2e] border rounded-2xl flex flex-col items-center transition-all group relative overflow-hidden ${selectedTab === 'webhook' ? 'border-violet-500 shadow-2xl shadow-violet-600/10' : 'border-[#2a2a4a] hover:bg-[#1f1f3a]'
                            }`}
                    >
                        <div className="w-16 h-16 rounded-2xl bg-violet-500/10 flex items-center justify-center text-violet-400 mb-6 group-hover:scale-110 transition-transform">
                            <Globe size={32} />
                        </div>
                        <h4 className="font-bold mb-2">Webhook</h4>
                        <p className="text-xs text-gray-500 text-center">Trigger via HTTP POST to a unique URL endpoint.</p>
                        <span className="absolute top-2 right-2 text-[8px] bg-white/5 text-violet-400/60 uppercase font-bold py-0.5 px-1.5 rounded tracking-widest border border-violet-500/20">Coming soon</span>
                    </button>

                    {/* Event Card */}
                    <button
                        className={`p-6 bg-[#1a1a2e] border rounded-2xl flex flex-col items-center transition-all group relative overflow-hidden border-[#2a2a4a] opacity-50 cursor-not-allowed`}
                        onClick={() => toast.info('Event triggers (Email, Slack, etc.) coming in Phase 3!')}
                    >
                        <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-6">
                            <Zap size={32} />
                        </div>
                        <h4 className="font-bold mb-2">Event</h4>
                        <p className="text-xs text-gray-500 text-center">Trigger on emails, calendar events, or messages.</p>
                        <span className="absolute top-2 right-2 text-[8px] bg-white/5 text-cyan-400/60 uppercase font-bold py-0.5 px-1.5 rounded tracking-widest border border-cyan-500/20">Coming soon</span>
                    </button>
                </div>
            </section>

            {/* Selected Config Panel */}
            <AnimatePresence mode="wait">
                {selectedTab === 'schedule' && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-8 bg-[#1a1a2e] border border-[#2a2a4a] rounded-2xl"
                    >
                        <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
                            <Clock size={20} className="text-indigo-400" />
                            Configure schedule
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
                            <div className="space-y-4">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Run interval</label>
                                <Select onValueChange={handleScheduleSave} defaultValue={agent.interval}>
                                    <SelectTrigger className="h-12 bg-[#0f0f1a] border-[#2a2a4a] rounded-xl">
                                        <SelectValue placeholder="Select interval" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-[#1a1a2e] border-[#2a2a4a] text-white">
                                        <SelectItem value="15min">Every 15 minutes</SelectItem>
                                        <SelectItem value="30min">Every 30 minutes</SelectItem>
                                        <SelectItem value="1hour">Every 1 hour</SelectItem>
                                        <SelectItem value="6hour">Every 6 hours</SelectItem>
                                        <SelectItem value="daily">Daily</SelectItem>
                                        <SelectItem value="weekly">Weekly</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex items-center gap-4 bg-[#0f0f1a]/50 p-6 rounded-xl border border-[#2a2a4a]/50 h-12">
                                <div className="flex-1 text-sm font-medium text-gray-400">Enable trigger</div>
                                <Switch checked={agent.type === 'scheduled'} />
                            </div>
                        </div>
                    </motion.div>
                )}

                {selectedTab === 'webhook' && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-8 bg-[#1a1a2e] border border-[#2a2a4a] rounded-2xl"
                    >
                        <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <Globe size={20} className="text-violet-400" />
                            Webhook endpoint
                        </h4>
                        <p className="text-sm text-gray-400 mb-8">Make a POST request to this URL to trigger your agent. Responses will be sent to the reply URL.</p>

                        <div className="flex gap-2">
                            <div className="flex-1 bg-[#0f0f1a] border border-[#2a2a4a] rounded-xl px-4 py-3 font-mono text-sm text-gray-400 flex items-center overflow-hidden">
                                <span className="truncate">https://api.agentos.ai/v1/webhook/{agent.id}</span>
                            </div>
                            <Button
                                className="h-auto px-6 bg-violet-600 hover:bg-violet-700 font-bold rounded-xl"
                                onClick={handleCopy}
                            >
                                {copied ? <Check size={18} /> : <Copy size={18} />}
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Active Triggers List */}
            <section>
                <h4 className="text-sm font-bold border-b border-[#2a2a4a] pb-4 mb-6">Active triggers</h4>
                {agent.type === 'scheduled' ? (
                    <div className="p-4 bg-[#1a1a2e] border border-indigo-500/30 rounded-xl flex items-center justify-between group">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                                <Clock size={20} />
                            </div>
                            <div>
                                <h5 className="font-bold text-gray-200">Scheduled:Every {agent.interval || '1 hour'}</h5>
                                <div className="flex items-center gap-2 mt-1">
                                    <Badge className="bg-emerald-500 text-white border-0 text-[10px] uppercase font-bold h-4">Active</Badge>
                                    <span className="text-[10px] text-gray-600 font-mono">Next run in 12m</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="w-8 h-8 text-gray-500 hover:text-red-400 hover:bg-white/5"
                                onClick={handleRemoveTrigger}
                            >
                                <Trash2 size={16} />
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="p-12 border-2 border-dashed border-[#2a2a4a] rounded-2xl flex flex-col items-center justify-center text-center">
                        <Zap size={40} className="text-gray-700 mb-4" />
                        <h5 className="text-gray-400 font-bold mb-1">No triggers enabled</h5>
                        <p className="text-gray-600 text-xs">Set up a trigger to run this agent automatically.</p>
                    </div>
                )}
            </section>
        </div>
    )
}
