'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
    Search, Wrench, Globe, Code2, Plus, Shield, Filter,
    Mail, Send, BarChart3, FileText, Sparkles, Bot
} from 'lucide-react'
import { useTools } from '@/hooks/useTools'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

type Category = 'all' | 'web' | 'messaging' | 'finance' | 'data' | 'custom'

export default function ToolsPage() {
    const { data: tools, isLoading } = useTools()
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState<Category>('all')

    const categories: { label: string; value: Category }[] = [
        { label: 'All Tools', value: 'all' },
        { label: 'Web', value: 'web' },
        { label: 'Messaging', value: 'messaging' },
        { label: 'Finance', value: 'finance' },
        { label: 'Data', value: 'data' },
        { label: 'Custom', value: 'custom' },
    ]

    const builtInTools = [
        { name: 'Web Search', desc: 'Search the web with Google/Bing APIs', icon: Globe, category: 'web', verified: true },
        { name: 'Web Scraper', desc: 'Extract structured data from any URL', icon: Code2, category: 'web', verified: true },
        { name: 'Send Email', desc: 'Send emails via SMTP', icon: Mail, category: 'messaging', verified: true },
        { name: 'Telegram Bot', desc: 'Send messages via Telegram Bot API', icon: Send, category: 'messaging', verified: true },
        { name: 'CoinGecko', desc: 'Cryptocurrency prices and market data', icon: BarChart3, category: 'finance', verified: true },
        { name: 'CSV Analyzer', desc: 'Parse and analyze CSV/Excel data', icon: FileText, category: 'data', verified: true },
        { name: 'Image Gen', desc: 'Generate images with DALL-E / Flux', icon: Sparkles, category: 'data', verified: true },
        { name: 'AI Agent', desc: 'Chain another agent as a sub-task', icon: Bot, category: 'data', verified: true },
    ]

    const filteredTools = builtInTools.filter(t => {
        const matchSearch = !search || t.name.toLowerCase().includes(search.toLowerCase())
        const matchCat = category === 'all' || t.category === category
        return matchSearch && matchCat
    })

    return (
        <div className="flex-1 overflow-y-auto custom-scrollbar">
            {/* Header */}
            <header className="px-8 py-6 border-b border-border-primary sticky top-0 z-10 bg-bg-primary/80 backdrop-blur-xl">
                <div className="flex items-center justify-between mb-5">
                    <div>
                        <h1 className="text-2xl font-display font-bold text-text-primary tracking-tight">Tool Library</h1>
                        <p className="text-text-muted text-sm mt-0.5">Extend your agents with pre-built and custom tools.</p>
                    </div>
                    <button
                        onClick={() => toast.info('Custom tool creator coming soon')}
                        className="flex items-center gap-2 bg-accent-indigo hover:bg-accent-indigo/90 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all shadow-lg shadow-accent-indigo/20 active:scale-95"
                    >
                        <Plus size={16} />
                        Create Tool
                    </button>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-disabled" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search tools..."
                            className="w-full h-10 bg-bg-surface border border-border-primary rounded-lg pl-10 pr-4 text-sm text-text-primary placeholder:text-text-disabled focus:outline-none focus:border-accent-indigo/40 transition-colors"
                        />
                    </div>

                    <div className="flex items-center bg-bg-surface border border-border-primary rounded-lg p-0.5">
                        {categories.map(c => (
                            <button
                                key={c.value}
                                onClick={() => setCategory(c.value)}
                                className={cn(
                                    "px-3 py-1.5 rounded-md text-xs font-medium transition-all",
                                    category === c.value
                                        ? "bg-white/10 text-text-primary"
                                        : "text-text-muted hover:text-text-secondary"
                                )}
                            >
                                {c.label}
                            </button>
                        ))}
                    </div>
                </div>
            </header>

            <div className="px-8 py-8">
                {/* Built-in tools */}
                <section className="mb-10">
                    <h3 className="label-xs text-text-disabled mb-4">Platform Tools</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                        {filteredTools.map((tool, i) => (
                            <motion.div
                                key={tool.name}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.03 }}
                            >
                                <div className="surface-card-hover p-5 flex flex-col h-40">
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="w-10 h-10 rounded-xl bg-accent-indigo/10 border border-accent-indigo/15 flex items-center justify-center text-accent-indigo">
                                            <tool.icon size={18} />
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            {tool.verified && (
                                                <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-accent-emerald/10 text-accent-emerald font-semibold uppercase flex items-center gap-0.5">
                                                    <Shield size={8} /> Verified
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <h4 className="text-sm font-semibold text-text-primary mb-1">{tool.name}</h4>
                                    <p className="text-[11px] text-text-muted leading-relaxed flex-1">{tool.desc}</p>
                                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-border-primary">
                                        <span className="text-[9px] px-1.5 py-0.5 rounded-md bg-white/5 text-text-disabled font-mono uppercase">{tool.category}</span>
                                        <button className="text-[10px] text-accent-indigo font-semibold hover:text-accent-indigo/80 transition-colors">
                                            Details →
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* User's custom tools from API */}
                {tools && tools.filter(t => !t.isPublic).length > 0 && (
                    <section>
                        <h3 className="label-xs text-text-disabled mb-4">Custom Tools</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                            {tools.filter(t => !t.isPublic).map((tool, i) => (
                                <motion.div
                                    key={tool.id}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.03 }}
                                >
                                    <div className="surface-card-hover p-5 flex flex-col h-40">
                                        <div className="flex items-center justify-between mb-3">
                                            <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/15 flex items-center justify-center text-violet-400">
                                                {tool.type === 'http' ? <Globe size={18} /> : <Code2 size={18} />}
                                            </div>
                                            <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-violet-500/10 text-violet-400 font-semibold uppercase">Custom</span>
                                        </div>
                                        <h4 className="text-sm font-semibold text-text-primary mb-1">{tool.name}</h4>
                                        <p className="text-[11px] text-text-muted leading-relaxed flex-1">{tool.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    )
}
