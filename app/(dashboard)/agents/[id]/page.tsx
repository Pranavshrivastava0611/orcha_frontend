'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { useParams, useRouter, useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, Wrench, BookOpen, Zap, Brain, Settings2, Share, Rocket, ChevronLeft, Play, MonitorPlay, Hammer, Loader2, ChevronRight, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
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

    const { data: agent, isLoading } = useAgent(id as string)
    const updateAgent = useUpdateAgent(id as string)
    const publishAgent = usePublishAgent(id as string)

    useEffect(() => {
        if (agent) setName(agent.name)
    }, [agent])

    const debouncedUpdateName = useCallback(
        debounce(async (newName: string) => {
            try {
                await updateAgent.mutateAsync({ name: newName })
            } catch (e) {
                toast.error('Failed to update name')
            }
        }, 1000),
        [id]
    )

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value
        setName(val)
        debouncedUpdateName(val)
    }

    useEffect(() => {
        if (searchParams.get('run') === 'true') setMode('run')
    }, [searchParams])

    if (isLoading) return (
        <div className="h-[calc(100vh-100px)] flex flex-col items-center justify-center space-y-4 bg-[#080810]">
            <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
            <p className="text-gray-400 font-medium">Loading builder...</p>
        </div>
    )

    if (!agent) return (
        <div className="h-[calc(100vh-100px)] flex flex-col items-center justify-center space-y-4 bg-[#080810]">
            <p className="text-gray-400 font-medium">Agent not found</p>
            <Button variant="outline" onClick={() => router.push('/agents')}>Back to agents</Button>
        </div>
    )

    const handlePublish = async () => {
        try {
            await publishAgent.mutateAsync()
            toast.success('Agent published successfully!')
        } catch (error: any) {
            toast.error(error.message || 'Failed to publish agent')
        }
    }

    const tabs = [
        { id: 'prompt', label: 'Prompt', icon: FileText },
        { id: 'tools', label: 'Tools', icon: Wrench },
        { id: 'knowledge', label: 'Knowledge', icon: BookOpen },
        { id: 'triggers', label: 'Triggers', icon: Zap },
        { id: 'memory', label: 'Memory', icon: Brain },
        { id: 'advanced', label: 'Advanced', icon: Settings2 },
    ]

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'published': return <Badge className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 font-bold uppercase text-[9px] px-2 py-0">Published</Badge>
            case 'paused': return <Badge className="bg-amber-500/15 text-amber-400 border border-amber-500/20 font-bold uppercase text-[9px] px-2 py-0">Paused</Badge>
            case 'draft': return <Badge className="bg-gray-700/50 text-gray-500 border border-gray-700 font-bold uppercase text-[9px] px-2 py-0">Draft</Badge>
            default: return null
        }
    }

    return (
        <div className="h-[calc(100vh-64px)] flex flex-col -m-4 md:-m-8 bg-[#080810] overflow-hidden">
            {/* Top bar */}
            <header className="flex items-center justify-between px-5 py-3 border-b border-white/5 bg-[#0d0d1a] sticky top-0 z-20 shrink-0 shadow-md">
                {/* Left: back + name */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => router.push('/agents')}
                        className="p-1.5 rounded-lg hover:bg-white/5 text-gray-500 hover:text-gray-300 transition-colors"
                    >
                        <ChevronLeft size={16} />
                    </button>
                    <div className="flex items-center gap-3">
                        <input
                            value={name}
                            onChange={handleNameChange}
                            className="bg-transparent text-sm font-semibold text-white focus:outline-none border-b border-transparent focus:border-indigo-500/50 pb-0.5 w-48 transition-all"
                        />
                        <div className="flex items-center h-full">
                            {getStatusBadge(agent.status)}
                        </div>
                    </div>
                </div>

                {/* Center: Build / Run tabs */}
                <div className="flex items-center bg-white/5 rounded-lg p-0.5 border border-white/5">
                    <button
                        className={cn(
                            "px-4 py-1.5 rounded-md text-xs font-semibold transition-all duration-200",
                            mode === 'build' ? 'bg-white/10 text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'
                        )}
                        onClick={() => setMode('build')}
                    >
                        Build
                    </button>
                    <button
                        className={cn(
                            "px-4 py-1.5 rounded-md text-xs font-semibold transition-all duration-200",
                            mode === 'run' ? 'bg-white/10 text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'
                        )}
                        onClick={() => setMode('run')}
                    >
                        Run
                    </button>
                </div>

                {/* Right: actions */}
                <div className="flex items-center gap-4">
                    <div className="flex flex-col items-end mr-1">
                        <span className="text-[9px] font-mono text-indigo-400 opacity-70 tracking-tighter uppercase whitespace-nowrap">
                            {updateAgent.isPending ? 'Saving...' : 'All changes saved'}
                        </span>
                    </div>
                    <button
                        onClick={handlePublish}
                        disabled={publishAgent.isPending}
                        className={cn(
                            "px-4 py-1.5 rounded-lg text-xs font-bold transition-all shadow-lg active:scale-95 disabled:opacity-50",
                            agent.status === 'published'
                                ? "bg-emerald-600/10 text-emerald-400 border border-emerald-500/20"
                                : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/20 font-bold"
                        )}
                    >
                        {publishAgent.isPending ? 'Publishing...' : agent.status === 'published' ? 'Published ✓' : 'Publish'}
                    </button>
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden">
                {mode === 'build' ? (
                    <>
                        {/* Left Panel Tabs */}
                        <aside className="w-[200px] border-r border-white/5 bg-[#0d0d1a] flex flex-col gap-1 p-2 shrink-0 overflow-y-auto custom-scrollbar">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as Tab)}
                                    className={cn(
                                        "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-all text-left group",
                                        activeTab === tab.id
                                            ? "bg-indigo-600/15 text-indigo-300 border border-indigo-500/20 shadow-sm"
                                            : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                                    )}
                                >
                                    <tab.icon size={14} className={cn("shrink-0 transition-colors", activeTab === tab.id ? "text-indigo-400" : "text-gray-700 group-hover:text-gray-500")} />
                                    {tab.label}
                                </button>
                            ))}
                        </aside>

                        <main className="flex-1 overflow-y-auto bg-[#080810] relative custom-scrollbar">
                            <div className="max-w-5xl mx-auto p-12 lg:p-16">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeTab}
                                        initial={{ opacity: 0, x: 5 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -5 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        {activeTab === 'prompt' && <PromptPanel agent={agent} />}
                                        {activeTab === 'tools' && <ToolsPanel agent={agent} />}
                                        {activeTab === 'knowledge' && <KnowledgePanel agent={agent} />}
                                        {activeTab === 'triggers' && <TriggersPanel agent={agent} />}
                                        {activeTab === 'memory' && <MemoryPanel agent={agent} />}
                                        {activeTab === 'advanced' && (
                                            <div className="flex flex-col items-center justify-center py-24 text-center">
                                                <Settings2 size={48} className="text-gray-800 mb-8" />
                                                <h3 className="text-xl font-bold mb-2">Extended Fine-tuning</h3>
                                                <p className="text-gray-500 max-w-sm font-medium">Model-specific parameters like temperature, top-p, and frequency penalties are automatically optimized.</p>
                                            </div>
                                        )}
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </main>

                        {/* Right Panel: Performance & API */}
                        <aside className={cn(
                            "border-l border-white/5 bg-[#0d0d1a]/50 transition-all duration-300 relative overflow-hidden shrink-0 shadow-2xl",
                            rightPanelOpen ? 'w-80' : 'w-0'
                        )}>
                            <button
                                onClick={() => setRightPanelOpen(!rightPanelOpen)}
                                className="absolute -left-3 top-10 w-6 h-6 rounded-full bg-[#12121f] border border-white/10 text-gray-500 flex items-center justify-center hover:text-white hover:bg-indigo-600 transition-all z-20 shadow-md active:scale-90"
                            >
                                {rightPanelOpen ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
                            </button>

                            {rightPanelOpen && (
                                <div className="h-full overflow-y-auto custom-scrollbar p-8 space-y-12 animate-in fade-in slide-in-from-right-4 duration-300">
                                    <section className="space-y-4">
                                        <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-700">Performance</h4>
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="p-4 rounded-xl bg-white/5 border border-white/5 shadow-inner">
                                                <p className="text-[9px] font-bold text-gray-600 uppercase mb-1">Runs</p>
                                                <p className="text-xl font-mono font-bold text-white tracking-tighter">1.2k</p>
                                            </div>
                                            <div className="p-4 rounded-xl bg-white/5 border border-white/5 shadow-inner">
                                                <p className="text-[9px] font-bold text-gray-600 uppercase mb-1">Success</p>
                                                <p className="text-xl font-mono font-bold text-emerald-500 tracking-tighter">98%</p>
                                            </div>
                                        </div>
                                    </section>
                                    <section className="space-y-4">
                                        <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-700">Active Triggers</h4>
                                        {agent.type === 'scheduled' ? (
                                            <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-start gap-4 shadow-sm">
                                                <Clock className="w-5 h-5 text-indigo-400 mt-1" />
                                                <div>
                                                    <p className="text-sm font-bold text-indigo-300">Run Schedule</p>
                                                    <p className="text-[11px] text-indigo-400/70 mt-0.5 font-medium">Every 15m. Last run: 2m ago.</p>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex flex-col items-center justify-center p-8 bg-white/5 border border-dashed border-white/10 rounded-2xl text-center shadow-inner">
                                                <Zap size={24} className="text-gray-800 mb-2" />
                                                <p className="text-[11px] text-gray-600 font-medium">No active triggers.</p>
                                            </div>
                                        )}
                                    </section>
                                    <section className="space-y-4">
                                        <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-700">API Gateway</h4>
                                        <div className="p-4 bg-[#080810] rounded-xl border border-white/5 shadow-inner">
                                            <p className="text-[11px] font-mono text-gray-600 truncate">https://api.agentos.ai/v1/run/{agent.id}</p>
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
