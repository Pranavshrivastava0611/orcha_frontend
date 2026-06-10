'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { Play, Clock, Wrench } from 'lucide-react'
import { Agent } from '@/types'
import { formatDistanceToNow } from 'date-fns'
import { cn } from '@/lib/utils'

interface AgentCardProps {
    agent: Agent
    view?: 'grid' | 'list'
}

const gradients = [
    'linear-gradient(135deg, #6366F1, #8B5CF6)',
    'linear-gradient(135deg, #06B6D4, #6366F1)',
    'linear-gradient(135deg, #10B981, #06B6D4)',
    'linear-gradient(135deg, #F59E0B, #EF4444)',
    'linear-gradient(135deg, #8B5CF6, #EC4899)',
    'linear-gradient(135deg, #14B8A6, #6366F1)',
]

function getGradient(id: string) {
    const hash = id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0)
    return gradients[hash % gradients.length]
}

function StatusDot({ status }: { status: string }) {
    return (
        <span className={cn(
            "relative inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full",
            status === 'published' && "bg-accent-emerald/10 text-accent-emerald",
            status === 'paused' && "bg-accent-amber/10 text-accent-amber",
            status === 'draft' && "bg-white/5 text-text-disabled",
        )}>
            <span className={cn(
                "w-1.5 h-1.5 rounded-full",
                status === 'published' && "bg-accent-emerald status-pulse",
                status === 'paused' && "bg-accent-amber",
                status === 'draft' && "bg-text-disabled",
            )} />
            {status === 'published' ? 'Active' : status}
        </span>
    )
}

export function AgentCard({ agent, view = 'grid' }: AgentCardProps) {
    const router = useRouter()

    const handleRun = (e: React.MouseEvent) => {
        e.stopPropagation()
        router.push(`/agents/${agent.id}?run=true`)
    }

    if (view === 'list') {
        return (
            <div
                onClick={() => router.push(`/agents/${agent.id}`)}
                className="group flex items-center gap-4 p-3.5 rounded-xl border border-border-primary bg-bg-surface hover:bg-bg-elevated hover:border-accent-indigo/20 transition-all duration-200 cursor-pointer"
            >
                <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-md"
                    style={{ background: getGradient(agent.id) }}
                >
                    {agent.name[0].toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-text-primary truncate group-hover:text-white">{agent.name}</h3>
                    <p className="text-xs text-text-muted truncate mt-0.5">{agent.description || 'No description'}</p>
                </div>
                <StatusDot status={agent.status} />
                <button
                    onClick={handleRun}
                    className="p-2.5 rounded-lg bg-accent-indigo/10 text-accent-indigo hover:bg-accent-indigo hover:text-white transition-all opacity-0 group-hover:opacity-100 active:scale-95"
                >
                    <Play size={14} fill="currentColor" />
                </button>
            </div>
        )
    }

    return (
        <div
            onClick={() => router.push(`/agents/${agent.id}`)}
            className="surface-card-hover group cursor-pointer p-5 flex flex-col h-full"
        >
            {/* Top */}
            <div className="flex items-start justify-between mb-4">
                <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white shadow-md"
                    style={{ background: getGradient(agent.id) }}
                >
                    {agent.name[0].toUpperCase()}
                </div>
                <StatusDot status={agent.status} />
            </div>

            {/* Content */}
            <h3 className="font-semibold text-text-primary group-hover:text-white transition-colors mb-1 text-[15px]">
                {agent.name}
            </h3>
            <p className="text-xs text-text-muted line-clamp-2 mb-4 h-8 leading-relaxed">
                {agent.description || 'No description provided.'}
            </p>

            {/* Meta chips */}
            <div className="flex items-center gap-2 mb-4 mt-auto flex-wrap">
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-accent-indigo/8 text-accent-indigo border border-accent-indigo/10 font-mono font-medium">
                    {agent.model?.includes('flash') ? 'Gemini Flash' : agent.model?.includes('pro') ? 'Gemini Pro' : agent.model?.split('/').pop() || 'gemini'}
                </span>
                {agent.toolIds && agent.toolIds.length > 0 && (
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 text-text-muted font-medium flex items-center gap-1">
                        <Wrench size={9} />
                        {agent.toolIds.length} tool{agent.toolIds.length !== 1 ? 's' : ''}
                    </span>
                )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-3 border-t border-border-primary">
                <span className="text-[10px] text-text-disabled font-medium flex items-center gap-1">
                    <Clock size={10} />
                    {agent.updatedAt ? formatDistanceToNow(new Date(agent.updatedAt), { addSuffix: true }) : 'Just now'}
                </span>
                <button
                    onClick={handleRun}
                    className="flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-lg bg-accent-indigo/10 text-accent-indigo hover:bg-accent-indigo hover:text-white transition-all opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 active:scale-95 font-medium"
                >
                    <Play size={10} fill="currentColor" />
                    Run
                </button>
            </div>
        </div>
    )
}
