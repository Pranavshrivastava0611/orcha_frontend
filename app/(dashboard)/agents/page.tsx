'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Plus, Search, Bot, Sparkles, LayoutGrid, List,
    Filter, Loader2, ArrowRight, X
} from 'lucide-react'
import { useAgents, useCreateAgent } from '@/hooks/useAgents'
import { AgentCard } from '@/components/dashboard/AgentCard'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from '@/components/ui/dialog'

type FilterType = 'all' | 'published' | 'scheduled' | 'draft'

export default function AgentsPage() {
    const router = useRouter()
    const { data: agents, isLoading } = useAgents()
    const createAgent = useCreateAgent()
    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState<FilterType>('all')
    const [view, setView] = useState<'grid' | 'list'>('grid')
    const [showCreateDialog, setShowCreateDialog] = useState(false)
    const [prompt, setPrompt] = useState('')

    const filters: { label: string; value: FilterType }[] = [
        { label: 'All', value: 'all' },
        { label: 'Active', value: 'published' },
        { label: 'Scheduled', value: 'scheduled' },
        { label: 'Draft', value: 'draft' },
    ]

    const templates = [
        { name: 'Customer Support', description: 'Handle customer queries with context-aware responses', color: '#6366F1', prompt: 'Create an intelligent customer support agent that can handle common queries, provide helpful responses, and escalate complex issues.' },
        { name: 'Data Extraction', description: 'Extract structured data from websites and APIs', color: '#10B981', prompt: 'Create a data extraction agent that can scrape websites, parse HTML content, and return structured JSON data.' },
        { name: 'Code Reviewer', description: 'Review code for bugs, style, and best practices', color: '#8B5CF6', prompt: 'Create a code review agent that analyzes code for bugs, security vulnerabilities, and style issues.' },
        { name: 'Email Digest', description: 'Summarize and categorize incoming emails', color: '#F59E0B', prompt: 'Create an email digest agent that monitors and summarizes emails, categorizes them by priority.' },
    ]

    const filteredAgents = agents?.filter(a => {
        const matchesSearch = !search || a.name.toLowerCase().includes(search.toLowerCase()) || a.description?.toLowerCase().includes(search.toLowerCase())
        const matchesFilter = filter === 'all' ||
            (filter === 'published' && a.status === 'published') ||
            (filter === 'scheduled' && a.type === 'scheduled') ||
            (filter === 'draft' && a.status === 'draft')
        return matchesSearch && matchesFilter
    }) ?? []

    const handleCreate = async () => {
        if (!prompt.trim()) return
        try {
            const result = await createAgent.mutateAsync(prompt)
            toast.success('Agent created!')
            setShowCreateDialog(false)
            setPrompt('')
            router.push(`/agents/${result.agent?.id || result.id}`)
        } catch (e: any) {
            toast.error(e?.response?.data?.error || 'Failed to create agent')
        }
    }

    return (
        <div className="flex-1 overflow-y-auto custom-scrollbar">
            {/* Header */}
            <header className="px-8 py-6 border-b border-border-primary sticky top-0 z-10 bg-bg-primary/80 backdrop-blur-xl">
                <div className="flex items-center justify-between mb-5">
                    <div>
                        <h1 className="text-2xl font-display font-bold text-text-primary tracking-tight">Agents</h1>
                        <p className="text-text-muted text-sm mt-0.5">
                            {agents?.length ?? 0} agent{(agents?.length ?? 0) !== 1 ? 's' : ''} in your workspace
                        </p>
                    </div>
                    <button
                        onClick={() => setShowCreateDialog(true)}
                        className="flex items-center gap-2 bg-accent-indigo hover:bg-accent-indigo/90 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all shadow-lg shadow-accent-indigo/20 active:scale-95"
                    >
                        <Plus size={16} />
                        Create Agent
                    </button>
                </div>

                {/* Search & Filters */}
                <div className="flex items-center gap-3">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-disabled" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search agents..."
                            className="w-full h-10 bg-bg-surface border border-border-primary rounded-lg pl-10 pr-4 text-sm text-text-primary placeholder:text-text-disabled focus:outline-none focus:border-accent-indigo/40 transition-colors"
                        />
                    </div>

                    <div className="flex items-center bg-bg-surface border border-border-primary rounded-lg p-0.5">
                        {filters.map(f => (
                            <button
                                key={f.value}
                                onClick={() => setFilter(f.value)}
                                className={cn(
                                    "px-3 py-1.5 rounded-md text-xs font-medium transition-all",
                                    filter === f.value
                                        ? "bg-white/10 text-text-primary"
                                        : "text-text-muted hover:text-text-secondary"
                                )}
                            >
                                {f.label}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center bg-bg-surface border border-border-primary rounded-lg p-0.5 ml-auto">
                        <button
                            onClick={() => setView('grid')}
                            className={cn("p-1.5 rounded-md transition-all", view === 'grid' ? "bg-white/10 text-text-primary" : "text-text-disabled")}
                        >
                            <LayoutGrid size={16} />
                        </button>
                        <button
                            onClick={() => setView('list')}
                            className={cn("p-1.5 rounded-md transition-all", view === 'list' ? "bg-white/10 text-text-primary" : "text-text-disabled")}
                        >
                            <List size={16} />
                        </button>
                    </div>
                </div>
            </header>

            <div className="px-8 py-8 space-y-8">
                {/* Templates */}
                <section>
                    <h3 className="label-xs text-text-disabled mb-4">Start from a template</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {templates.map((t, i) => (
                            <motion.button
                                key={t.name}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                onClick={() => {
                                    setPrompt(t.prompt)
                                    setShowCreateDialog(true)
                                }}
                                className="surface-card-hover p-4 text-left group"
                            >
                                <div
                                    className="w-8 h-8 rounded-lg flex items-center justify-center mb-3 text-white text-xs font-bold"
                                    style={{ background: t.color + '20', color: t.color }}
                                >
                                    <Bot size={16} />
                                </div>
                                <h4 className="text-sm font-semibold text-text-primary mb-1">{t.name}</h4>
                                <p className="text-[11px] text-text-muted leading-relaxed">{t.description}</p>
                            </motion.button>
                        ))}
                    </div>
                </section>

                {/* Agent Grid */}
                <section>
                    <h3 className="label-xs text-text-disabled mb-4">Your agents</h3>
                    {isLoading ? (
                        <div className={cn(
                            view === 'grid'
                                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                                : "flex flex-col gap-2"
                        )}>
                            {[1, 2, 3, 4, 5, 6].map(i => (
                                <div key={i} className={cn("skeleton-shimmer rounded-xl", view === 'grid' ? "h-44" : "h-16")} />
                            ))}
                        </div>
                    ) : filteredAgents.length > 0 ? (
                        <div className={cn(
                            view === 'grid'
                                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                                : "flex flex-col gap-2"
                        )}>
                            {filteredAgents.map((agent, i) => (
                                <motion.div
                                    key={agent.id}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.03 }}
                                >
                                    <AgentCard agent={agent} view={view} />
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="surface-card p-16 flex flex-col items-center text-center gradient-mesh relative overflow-hidden">
                            <div className="relative z-10">
                                <div className="w-16 h-16 rounded-2xl bg-accent-indigo/10 border border-accent-indigo/20 flex items-center justify-center mb-4 mx-auto">
                                    <Bot size={28} className="text-accent-indigo" />
                                </div>
                                <h3 className="text-lg font-display font-bold text-text-primary mb-2">
                                    {search || filter !== 'all' ? 'No agents match your filters' : 'Create your first agent'}
                                </h3>
                                <p className="text-sm text-text-muted mb-6 max-w-sm">
                                    {search || filter !== 'all'
                                        ? 'Try adjusting your search or filter criteria.'
                                        : 'Describe what you need in plain English and Orcha will generate a fully configured agent.'
                                    }
                                </p>
                                {!(search || filter !== 'all') && (
                                    <button
                                        onClick={() => setShowCreateDialog(true)}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent-indigo hover:bg-accent-indigo/90 text-white text-sm font-semibold transition-all shadow-lg shadow-accent-indigo/20 active:scale-95"
                                    >
                                        <Sparkles size={16} />
                                        Create with AI
                                    </button>
                                )}
                            </div>
                        </div>
                    )}
                </section>
            </div>

            {/* Create Agent Dialog */}
            <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                <DialogContent className="bg-bg-surface border-border-primary text-text-primary sm:max-w-lg p-0 overflow-hidden shadow-2xl">
                    <DialogHeader className="p-6 pb-4">
                        <DialogTitle className="text-lg font-display font-bold flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-accent-indigo/10 flex items-center justify-center">
                                <Sparkles size={16} className="text-accent-indigo" />
                            </div>
                            Create with AI
                        </DialogTitle>
                        <DialogDescription className="text-text-muted text-sm">
                            Describe your agent and Gemini will generate the full configuration.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="px-6 pb-6 space-y-4">
                        <div className="relative">
                            <textarea
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="e.g. Create a web scraping agent that monitors competitor prices every 6 hours and sends a Telegram summary..."
                                className="w-full h-32 bg-bg-elevated border border-border-primary rounded-xl p-4 text-sm text-text-primary placeholder:text-text-disabled focus:outline-none focus:border-accent-indigo/40 transition-colors resize-none leading-relaxed"
                                maxLength={500}
                            />
                            <span className="absolute bottom-3 right-3 text-[10px] text-text-disabled font-mono">
                                {prompt.length}/500
                            </span>
                        </div>

                        {/* Quick prompts */}
                        <div className="flex flex-wrap gap-2">
                            {['Web scraper + email digest', 'Customer support bot', 'Market research agent'].map(q => (
                                <button
                                    key={q}
                                    onClick={() => setPrompt(q)}
                                    className="text-[11px] px-3 py-1.5 rounded-lg bg-white/[0.03] border border-border-primary text-text-muted hover:text-text-primary hover:border-accent-indigo/30 transition-all"
                                >
                                    {q}
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={handleCreate}
                            disabled={!prompt.trim() || createAgent.isPending}
                            className="w-full h-11 rounded-lg bg-accent-indigo hover:bg-accent-indigo/90 text-white text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] shadow-lg shadow-accent-indigo/20 flex items-center justify-center gap-2"
                        >
                            {createAgent.isPending ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Generating...
                                </>
                            ) : (
                                <>
                                    <Sparkles size={16} />
                                    Generate Agent
                                </>
                            )}
                        </button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}
