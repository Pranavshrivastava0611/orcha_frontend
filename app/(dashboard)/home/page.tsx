'use client'

import React from 'react'
import { Bot, Activity, Zap, Shield, Plus, ArrowUpRight, Clock, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useAgents } from '@/hooks/useAgents'
import { AgentCard } from '@/components/dashboard/AgentCard'
import { cn } from '@/lib/utils'

export default function DashboardHomePage() {
    const router = useRouter()
    const { data: agents, isLoading } = useAgents()

    const activeCount = agents?.filter(a => a.status === 'published').length ?? 0
    const totalAgents = agents?.length ?? 0

    const stats = [
        { label: 'Total Agents', value: totalAgents, icon: Bot, color: 'text-accent-indigo', bg: 'bg-accent-indigo/10', border: 'border-accent-indigo/10' },
        { label: 'Active Now', value: activeCount, icon: Activity, color: 'text-accent-emerald', bg: 'bg-accent-emerald/10', border: 'border-accent-emerald/10', pulse: activeCount > 0 },
        { label: 'Success Rate', value: '98.2%', icon: Zap, color: 'text-accent-amber', bg: 'bg-accent-amber/10', border: 'border-accent-amber/10' },
        { label: 'Credentials', value: '12', icon: Shield, color: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/10' },
    ]

    const recentActivity = [
        { agent: 'Crypto Tracker', event: 'ran successfully', icon: CheckCircle2, color: 'text-accent-emerald', time: '2m ago' },
        { agent: 'Lead Scraper', event: 'is running...', icon: Activity, color: 'text-accent-indigo', time: 'Just now' },
        { agent: 'Support Bot', event: 'credential requested', icon: AlertTriangle, color: 'text-accent-amber', time: '12m ago' },
        { agent: 'Email Digest', event: 'run failed', icon: XCircle, color: 'text-accent-red', time: '1h ago' },
        { agent: 'Data Extractor', event: 'ran successfully', icon: CheckCircle2, color: 'text-accent-emerald', time: '2h ago' },
    ]

    return (
        <div className="flex-1 flex overflow-hidden">
            {/* Main Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
                {/* Header */}
                <header className="px-8 py-6 border-b border-border-primary sticky top-0 z-10 bg-bg-primary/80 backdrop-blur-xl">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-display font-bold text-text-primary tracking-tight">Dashboard</h1>
                            <p className="text-text-muted text-sm mt-0.5">Overview of your AI agent fleet.</p>
                        </div>
                        <button
                            onClick={() => router.push('/agents')}
                            className="flex items-center gap-2 bg-accent-indigo hover:bg-accent-indigo/90 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all shadow-lg shadow-accent-indigo/20 active:scale-95"
                        >
                            <Plus size={16} />
                            New Agent
                        </button>
                    </div>
                </header>

                <div className="px-8 py-8 space-y-10">
                    {/* Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.06, duration: 0.35 }}
                            >
                                <div className={cn(
                                    "surface-card p-5 group cursor-default hover:bg-bg-elevated transition-all duration-200"
                                )}>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105", stat.bg, stat.border, "border")}>
                                            <stat.icon size={18} className={stat.color} />
                                        </div>
                                        {stat.pulse && (
                                            <div className="relative flex items-center gap-1.5">
                                                <span className="w-2 h-2 rounded-full bg-accent-emerald status-pulse" />
                                                <span className="text-[10px] text-accent-emerald font-semibold uppercase tracking-wider">Live</span>
                                            </div>
                                        )}
                                    </div>
                                    <h3 className="text-2xl font-bold text-text-primary font-mono tracking-tight">{stat.value}</h3>
                                    <p className="label-xs mt-1">{stat.label}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Recent Agents */}
                    <section>
                        <div className="flex items-center justify-between mb-5">
                            <h3 className="label-xs text-text-disabled">Recent Agents</h3>
                            <button
                                onClick={() => router.push('/agents')}
                                className="text-xs text-accent-indigo font-semibold flex items-center gap-1 hover:text-accent-indigo/80 transition-colors"
                            >
                                View all <ArrowUpRight size={14} />
                            </button>
                        </div>

                        {isLoading ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="h-44 surface-card skeleton-shimmer" />
                                ))}
                            </div>
                        ) : agents && agents.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {agents.slice(0, 6).map((agent, i) => (
                                    <motion.div
                                        key={agent.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                    >
                                        <AgentCard agent={agent} />
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="surface-card p-16 flex flex-col items-center text-center gradient-mesh relative overflow-hidden">
                                <div className="relative z-10">
                                    <div className="w-16 h-16 rounded-2xl bg-accent-indigo/10 border border-accent-indigo/20 flex items-center justify-center mb-4 mx-auto">
                                        <Bot size={28} className="text-accent-indigo" />
                                    </div>
                                    <h3 className="text-lg font-display font-bold text-text-primary mb-2">Create your first agent</h3>
                                    <p className="text-sm text-text-muted mb-6 max-w-sm">
                                        Describe what you need in plain English and Orcha will generate a fully configured agent.
                                    </p>
                                    <button
                                        onClick={() => router.push('/agents')}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent-indigo hover:bg-accent-indigo/90 text-white text-sm font-semibold transition-all shadow-lg shadow-accent-indigo/20 active:scale-95"
                                    >
                                        <Plus size={16} />
                                        Create Agent
                                    </button>
                                </div>
                            </div>
                        )}
                    </section>
                </div>
            </div>

            {/* Activity Sidebar */}
            <aside className="w-[320px] border-l border-border-primary bg-bg-sidebar overflow-y-auto custom-scrollbar hidden xl:block">
                <div className="p-6">
                    <h3 className="label-xs text-text-disabled mb-5">Activity Feed</h3>
                    <div className="space-y-1">
                        {recentActivity.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + i * 0.06 }}
                                className="p-3 rounded-lg hover:bg-white/[0.02] transition-colors cursor-pointer group"
                            >
                                <div className="flex items-start gap-3">
                                    <item.icon size={14} className={cn("mt-0.5 shrink-0", item.color)} />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-[13px] text-text-primary leading-snug">
                                            <span className="font-semibold">{item.agent}</span>{' '}
                                            <span className="text-text-muted">{item.event}</span>
                                        </p>
                                        <p className="text-[10px] text-text-disabled font-mono mt-1">{item.time}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Quick Tip */}
                <div className="mx-4 mb-6 p-5 rounded-xl bg-accent-indigo/5 border border-accent-indigo/10">
                    <p className="label-xs text-accent-indigo mb-2">Quick Tip</p>
                    <p className="text-[12px] text-text-muted leading-relaxed">
                        Use scheduled agents with the <code className="text-accent-indigo font-mono text-[11px]">web_search</code> tool to build autonomous research bots that run on autopilot.
                    </p>
                </div>
            </aside>
        </div>
    )
}
