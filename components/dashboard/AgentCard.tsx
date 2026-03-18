'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { Play, Bot, Clock } from 'lucide-react'
import { motion } from 'framer-motion'
import { Agent } from '@/types'
import { formatDistanceToNow } from 'date-fns'
import { cn } from '@/lib/utils'

interface AgentCardProps {
    agent: Agent
    view?: 'grid' | 'list'
}

function getAgentColor(id: string): string {
    const colors = [
        'linear-gradient(135deg, #6366f1, #8b5cf6)',
        'linear-gradient(135deg, #06b6d4, #6366f1)',
        'linear-gradient(135deg, #10b981, #06b6d4)',
        'linear-gradient(135deg, #f59e0b, #ef4444)',
        'linear-gradient(135deg, #8b5cf6, #ec4899)',
        'linear-gradient(135deg, #ef4444, #f59e0b)',
    ]
    const hash = id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0)
    return colors[hash % colors.length]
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
                className="group flex items-center gap-4 p-3 rounded-xl border border-white/8 bg-[#12121f] hover:border-indigo-500/30 hover:bg-[#16162a] transition-all duration-200 cursor-pointer"
            >
                <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0"
                    style={{ background: getAgentColor(agent.id) }}
                >
                    {agent.name[0].toUpperCase()}
                </div>

                <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-100 truncate group-hover:text-white transition-colors">
                        {agent.name}
                    </h3>
                    <p className="text-xs text-gray-500 truncate mt-0.5">
                        {agent.description || 'No description'}
                    </p>
                </div>

                <div className="flex items-center gap-6 px-4">
                    <div className="flex flex-col items-end">
                        <span className={cn(
                            "text-[10px] px-2 py-0.5 rounded-full font-medium",
                            agent.status === 'published' ? 'bg-emerald-500/10 text-emerald-400' :
                                agent.status === 'paused' ? 'bg-amber-500/10 text-amber-400' : 'bg-gray-700/50 text-gray-500'
                        )}>
                            {agent.status}
                        </span>
                        <span className="text-[10px] text-gray-700 mt-1 font-mono">
                            {agent.model?.split('-')[0] || 'claude'}
                        </span>
                    </div>

                    <button
                        onClick={handleRun}
                        className="p-2 rounded-lg bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-600 border-transparent hover:text-white transition-all opacity-0 group-hover:opacity-100 active:scale-95"
                    >
                        <Play size={14} fill="currentColor" />
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div
            onClick={() => router.push(`/agents/${agent.id}`)}
            className="group relative overflow-hidden rounded-xl border border-white/8 bg-[#12121f] hover:border-indigo-500/30 hover:bg-[#16162a] transition-all duration-200 cursor-pointer p-5 h-full flex flex-col shadow-sm"
        >
            {/* Status indicator stripe at top */}
            <div className={cn(
                "absolute top-0 left-0 right-0 h-0.5 rounded-t-xl",
                agent.status === 'published' ? 'bg-emerald-500' :
                    agent.status === 'paused' ? 'bg-amber-500' : 'bg-gray-700'
            )} />

            <div className="flex items-start justify-between mb-4">
                {/* Avatar */}
                <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-black/20"
                    style={{ background: getAgentColor(agent.id) }}
                >
                    {agent.name[0].toUpperCase()}
                </div>
                {/* Status badge */}
                <span className={cn(
                    "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider",
                    agent.status === 'published'
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                        : agent.status === 'paused'
                            ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                            : 'bg-gray-700/50 text-gray-500 border border-gray-700'
                )}>
                    {agent.status === 'published' ? '● Published' : agent.status === 'paused' ? '● Paused' : '○ Draft'}
                </span>
            </div>

            <h3 className="font-semibold text-gray-100 group-hover:text-white transition-colors mb-1">
                {agent.name}
            </h3>
            <p className="text-xs text-gray-500 line-clamp-2 mb-4 h-8">
                {agent.description || 'No description provided for this agent.'}
            </p>

            {/* Model chip */}
            <div className="flex items-center gap-2 mb-4 mt-auto">
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/15 font-mono">
                    {agent.model?.split('-')[0] || 'claude'}
                </span>
                {agent.toolIds && agent.toolIds.length > 0 && (
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 text-gray-600 font-medium">
                        {agent.toolIds.length} tool{agent.toolIds.length !== 1 ? 's' : ''}
                    </span>
                )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-3 border-t border-white/5">
                <span className="text-[10px] text-gray-700 font-medium flex items-center gap-1">
                    <Clock size={10} />
                    {agent.updatedAt ? formatDistanceToNow(new Date(agent.updatedAt), { addSuffix: true }) : 'Just now'}
                </span>
                <button
                    onClick={handleRun}
                    className="flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-lg bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-600 hover:text-white transition-all opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 active:scale-95"
                >
                    <Play size={10} fill="currentColor" />
                    Run
                </button>
            </div>
        </div>
    )
}
