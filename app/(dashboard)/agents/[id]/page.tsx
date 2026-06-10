'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { useParams, useRouter, useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
    FileText, Wrench, BookOpen, Zap, Brain, Settings2,
    ChevronLeft, Play, Loader2, ChevronRight, Clock,
    Check, Rocket, Pencil
} from 'lucide-react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { PromptPanel } from '@/components/agent-builder/PromptPanel'
import { ToolsPanel } from '@/components/agent-builder/ToolsPanel'
import { KnowledgePanel } from '@/components/agent-builder/KnowledgePanel'
import { TriggersPanel } from '@/components/agent-builder/TriggersPanel'
import { MemoryPanel } from '@/components/agent-builder/MemoryPanel'
import { RunPanel } from '@/components/agent-builder/RunPanel'
import { useAgent, useUpdateAgent, usePublishAgent } from '@/hooks/useAgents'
import { toast } from 'sonner'
import debounce from 'lodash/debounce'
import { cn } from '@/lib/utils'
import { useAppStore } from '@/lib/store'

type Tab = 'prompt' | 'tools' | 'knowledge' | 'triggers' | 'memory' | 'advanced'
type Mode = 'build' | 'run'

export default function AgentBuilderPage() {
    const { id } = useParams()
    const router = useRouter()
    const searchParams = useSearchParams()
    const [activeTab, setActiveTab] = useState<Tab>('prompt')
    const [mode, setMode] = useState<Mode>('build')
    const [rightPanelOpen, setRightPanelOpen] = useState(true)
    const [name, setName] = useState('')
    const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle')
    const { setSidebarOpen } = useAppStore()

    const { data: agent, isLoading } = useAgent(id as string)
    const updateAgent = useUpdateAgent(id as string)
    const publishAgent = usePublishAgent(id as string)

    // Collapse sidebar in builder for max space
    useEffect(() => {
        setSidebarOpen(false)
        return () => setSidebarOpen(true)
    }, [setSidebarOpen])

    useEffect(() => {
        if (agent) setName(agent.name)
    }, [agent])

    const debouncedUpdateName = useCallback(
        debounce(async (newName: string) => {
            try {
                setSaveState('saving')
                await updateAgent.mutateAsync({ name: newName })
                setSaveState('saved')
                setTimeout(() => setSaveState('idle'), 2000)
            } catch {
                toast.error('Failed to update name')
                setSaveState('idle')
            }
        }, 1000),
        [id]
    )

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value)
        debouncedUpdateName(e.target.value)
    }

    useEffect(() => {
        if (searchParams.get('run') === 'true') setMode('run')
    }, [searchParams])

    if (isLoading) return (
        <div className="flex-1 flex items-center justify-center bg-bg-primary">
            <div className="flex flex-col items-center gap-3">
                <Loader2 className="w-8 h-8 text-accent-indigo animate-spin" />
                <p className="text-text-muted text-sm font-medium">Loading builder...</p>
            </div>
        </div>
    )

    if (!agent) return (
        <div className="flex-1 flex flex-col items-center justify-center bg-bg-primary gap-4">
            <p className="text-text-muted font-medium">Agent not found</p>
            <button onClick={() => router.push('/agents')} className="text-sm text-accent-indigo hover:underline">
                Back to agents
            </button>
        </div>
    )

    const handlePublish = async () => {
        try {
            await publishAgent.mutateAsync()
            toast.success('Agent published!')
        } catch (error: any) {
            toast.error(error.message || 'Failed to publish agent')
        }
    }

    const tabs = [
        { id: 'prompt' as Tab, label: 'Prompt', icon: FileText },
        { id: 'tools' as Tab, label: 'Tools', icon: Wrench },
        { id: 'knowledge' as Tab, label: 'Knowledge', icon: BookOpen },
        { id: 'triggers' as Tab, label: 'Triggers', icon: Zap },
        { id: 'memory' as Tab, label: 'Memory', icon: Brain },
        { id: 'advanced' as Tab, label: 'Advanced', icon: Settings2 },
    ]

    return (
        <div className="flex-1 flex flex-col bg-bg-primary overflow-hidden">
            {/* Top bar */}
            <header className="flex items-center justify-between px-4 h-12 border-b border-border-primary bg-bg-sidebar shrink-0">
                {/* Left */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => router.push('/agents')}
                        className="p-1.5 rounded-md hover:bg-white/[0.05] text-text-disabled hover:text-text-secondary transition-colors"
                    >
                        <ChevronLeft size={16} />
                    </button>
                    <div className="w-px h-5 bg-border-primary" />
                    <input
                        value={name}
                        onChange={handleNameChange}
                        className="bg-transparent text-sm font-semibold text-text-primary focus:outline-none border-b border-transparent focus:border-accent-indigo/50 pb-0.5 w-48 transition-all"
                    />
                    <span className={cn(
                        "text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full",
                        agent.status === 'published' && "bg-accent-emerald/10 text-accent-emerald",
                        agent.status === 'paused' && "bg-accent-amber/10 text-accent-amber",
                        agent.status === 'draft' && "bg-white/5 text-text-disabled",
                    )}>
                        {agent.status === 'published' ? '● Active' : agent.status}
                    </span>
                </div>

                {/* Center: Build/Run toggle */}
                <div className="flex items-center bg-white/[0.04] rounded-lg p-0.5 border border-border-primary">
                    <button
                        className={cn(
                            "px-4 py-1 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5",
                            mode === 'build' ? 'bg-white/10 text-text-primary shadow-sm' : 'text-text-muted hover:text-text-secondary'
                        )}
                        onClick={() => setMode('build')}
                    >
                        <Pencil size={12} />
                        Build
                    </button>
                    <button
                        className={cn(
                            "px-4 py-1 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5",
                            mode === 'run' ? 'bg-white/10 text-text-primary shadow-sm' : 'text-text-muted hover:text-text-secondary'
                        )}
                        onClick={() => setMode('run')}
                    >
                        <Play size={12} />
                        Run
                    </button>
                </div>

                {/* Right */}
                <div className="flex items-center gap-3">
                    <AnimatePresence mode="wait">
                        {saveState !== 'idle' && (
                            <motion.span
                                initial={{ opacity: 0, x: 4 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 4 }}
                                className={cn(
                                    "text-[10px] font-mono tracking-tight",
                                    saveState === 'saving' ? "text-accent-amber" : "text-accent-emerald"
                                )}
                            >
                                {saveState === 'saving' ? 'Saving...' : '✓ Saved'}
                            </motion.span>
                        )}
                    </AnimatePresence>
                    <button
                        onClick={handlePublish}
                        disabled={publishAgent.isPending}
                        className={cn(
                            "px-4 py-1.5 rounded-lg text-xs font-semibold transition-all active:scale-95 disabled:opacity-50",
                            agent.status === 'published'
                                ? "bg-accent-emerald/10 text-accent-emerald border border-accent-emerald/20"
                                : "bg-accent-indigo hover:bg-accent-indigo/90 text-white shadow-md shadow-accent-indigo/20"
                        )}
                    >
                        {publishAgent.isPending ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : agent.status === 'published' ? (
                            <span className="flex items-center gap-1"><Check size={12} /> Published</span>
                        ) : (
                            <span className="flex items-center gap-1"><Rocket size={12} /> Deploy</span>
                        )}
                    </button>
                </div>
            </header>

            {/* Content */}
            <div className="flex-1 flex overflow-hidden">
                {mode === 'build' ? (
                    <>
                        {/* Tab sidebar */}
                        <aside className="w-[180px] border-r border-border-primary bg-bg-sidebar flex flex-col gap-0.5 p-2 shrink-0 overflow-y-auto custom-scrollbar">
                            <TooltipProvider delayDuration={0}>
                                {tabs.map((tab) => (
                                    <Tooltip key={tab.id}>
                                        <TooltipTrigger asChild>
                                            <button
                                                onClick={() => setActiveTab(tab.id)}
                                                className={cn(
                                                    "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all text-left group relative w-full",
                                                    activeTab === tab.id
                                                        ? "bg-accent-indigo/10 text-accent-indigo"
                                                        : "text-text-muted hover:text-text-secondary hover:bg-white/[0.03]"
                                                )}
                                            >
                                                {activeTab === tab.id && (
                                                    <motion.div
                                                        layoutId="builder-tab-active"
                                                        className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-4 rounded-r-full bg-accent-indigo"
                                                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                                                    />
                                                )}
                                                <tab.icon
                                                    size={15}
                                                    className={cn(
                                                        "shrink-0",
                                                        activeTab === tab.id ? "text-accent-indigo" : "text-text-disabled group-hover:text-text-muted"
                                                    )}
                                                />
                                                {tab.label}
                                            </button>
                                        </TooltipTrigger>
                                    </Tooltip>
                                ))}
                            </TooltipProvider>
                        </aside>

                        {/* Main editor area */}
                        <main className="flex-1 overflow-y-auto bg-bg-primary custom-scrollbar">
                            <div className="max-w-5xl mx-auto p-10 lg:p-14">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeTab}
                                        initial={{ opacity: 0, y: 6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -6 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        {activeTab === 'prompt' && <PromptPanel agent={agent} />}
                                        {activeTab === 'tools' && <ToolsPanel agent={agent} />}
                                        {activeTab === 'knowledge' && <KnowledgePanel agent={agent} />}
                                        {activeTab === 'triggers' && <TriggersPanel agent={agent} />}
                                        {activeTab === 'memory' && <MemoryPanel agent={agent} />}
                                        {activeTab === 'advanced' && (
                                            <div className="flex flex-col items-center justify-center py-24 text-center">
                                                <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-border-primary flex items-center justify-center mb-6">
                                                    <Settings2 size={28} className="text-text-disabled" />
                                                </div>
                                                <h3 className="text-lg font-display font-bold text-text-primary mb-2">Advanced Settings</h3>
                                                <p className="text-sm text-text-muted max-w-sm">
                                                    Temperature, top-p, frequency penalties, and model-specific parameters are automatically optimized based on your agent&apos;s purpose.
                                                </p>
                                            </div>
                                        )}
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </main>

                        {/* Right context panel */}
                        <aside className={cn(
                            "border-l border-border-primary bg-bg-sidebar transition-all duration-300 relative overflow-hidden shrink-0",
                            rightPanelOpen ? 'w-[280px]' : 'w-0'
                        )}>
                            <button
                                onClick={() => setRightPanelOpen(!rightPanelOpen)}
                                className="absolute -left-3 top-8 w-6 h-6 rounded-full bg-bg-elevated border border-border-primary text-text-disabled flex items-center justify-center hover:text-text-primary hover:bg-accent-indigo transition-all z-20 shadow-md active:scale-90"
                            >
                                {rightPanelOpen ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
                            </button>

                            {rightPanelOpen && (
                                <div className="h-full overflow-y-auto custom-scrollbar p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                                    {/* Performance */}
                                    <section className="space-y-3">
                                        <h4 className="label-xs text-text-disabled">Performance</h4>
                                        <div className="grid grid-cols-2 gap-2">
                                            <div className="p-3 rounded-lg bg-white/[0.02] border border-border-primary">
                                                <p className="label-xs mb-1">Runs</p>
                                                <p className="text-lg font-mono font-bold text-text-primary tracking-tight">1.2k</p>
                                            </div>
                                            <div className="p-3 rounded-lg bg-white/[0.02] border border-border-primary">
                                                <p className="label-xs mb-1">Success</p>
                                                <p className="text-lg font-mono font-bold text-accent-emerald tracking-tight">98%</p>
                                            </div>
                                        </div>
                                    </section>

                                    {/* Triggers */}
                                    <section className="space-y-3">
                                        <h4 className="label-xs text-text-disabled">Active Triggers</h4>
                                        {agent.type === 'scheduled' ? (
                                            <div className="p-3 bg-accent-indigo/5 border border-accent-indigo/10 rounded-xl flex items-start gap-3">
                                                <Clock className="w-4 h-4 text-accent-indigo mt-0.5" />
                                                <div>
                                                    <p className="text-[12px] font-semibold text-accent-indigo">Schedule Active</p>
                                                    <p className="text-[10px] text-accent-indigo/60 mt-0.5 font-medium">
                                                        {agent.interval || 'Every 1 hour'}
                                                    </p>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex flex-col items-center py-6 bg-white/[0.02] border border-dashed border-border-primary rounded-xl text-center">
                                                <Zap size={18} className="text-text-disabled mb-2" />
                                                <p className="text-[11px] text-text-disabled">No active triggers</p>
                                            </div>
                                        )}
                                    </section>

                                    {/* API */}
                                    <section className="space-y-3">
                                        <h4 className="label-xs text-text-disabled">API Endpoint</h4>
                                        <div className="p-3 bg-bg-primary rounded-lg border border-border-primary">
                                            <p className="text-[10px] font-mono text-text-disabled truncate">
                                                POST /api/run/{agent.id}
                                            </p>
                                        </div>
                                    </section>
                                </div>
                            )}
                        </aside>
                    </>
                ) : (
                    <RunPanel agent={agent} />
                )}
            </div>
        </div>
    )
}
