'use client'

import React, { useState } from 'react'
import {
    Plus, Search, Wrench, Globe, Code2, Cpu, ShieldCheck,
    X, Play, Settings2, Trash2, ExternalLink, Loader2, Mail,
    Send, PlusCircle, Sparkles, CheckCircle2, ChevronLeft
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
    Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { useTools } from '@/hooks/useTools'
import { useUpdateAgent } from '@/hooks/useAgents'
import { toast } from 'sonner'
import Editor from '@monaco-editor/react'
import { Agent, Tool } from '@/types'
import { cn } from '@/lib/utils'

export function ToolsPanel({ agent }: { agent: Agent }) {
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const { data: tools, isLoading } = useTools()
    const updateAgent = useUpdateAgent(agent.id)

    const handleRemoveTool = async (toolId: string) => {
        const newToolIds = (agent.toolIds || []).filter(id => id !== toolId)
        try {
            await updateAgent.mutateAsync({ toolIds: newToolIds })
            toast.success('Tool removed')
        } catch { toast.error('Failed to remove tool') }
    }

    const handleAddTool = async (toolId: string) => {
        if (agent.toolIds?.includes(toolId)) { toast.info('Already attached'); return }
        try {
            await updateAgent.mutateAsync({ toolIds: [...(agent.toolIds || []), toolId] })
            toast.success('Tool added')
            setIsDialogOpen(false)
        } catch { toast.error('Failed to add tool') }
    }

    const attachedTools = tools?.filter(t => agent.toolIds?.includes(t.id)) || []

    return (
        <div className="space-y-10">
            {/* Header */}
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent-indigo/10 border border-accent-indigo/15 flex items-center justify-center">
                    <Wrench size={22} className="text-accent-indigo" />
                </div>
                <div className="flex-1">
                    <h3 className="text-lg font-display font-bold text-text-primary">Tools</h3>
                    <p className="text-sm text-text-muted">Give your agent superpowers with tools and integrations.</p>
                </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
                <button
                    onClick={() => setIsDialogOpen(true)}
                    className="flex items-center gap-2 bg-accent-indigo hover:bg-accent-indigo/90 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all shadow-lg shadow-accent-indigo/20 active:scale-95"
                >
                    <PlusCircle size={16} />
                    Add Tool
                </button>
                <button
                    onClick={() => toast.info('MCP support coming soon!')}
                    className="flex items-center gap-2 bg-white/[0.03] border border-border-primary text-text-muted text-sm font-medium px-5 py-2.5 rounded-lg transition-all hover:text-text-secondary hover:border-accent-indigo/20"
                >
                    <Cpu size={16} />
                    Add MCP Server
                </button>
            </div>

            {/* Attached tools */}
            <section>
                <h4 className="label-xs text-text-disabled mb-4">
                    Active tools ({attachedTools.length})
                </h4>
                {isLoading ? (
                    <div className="space-y-2">
                        {[1, 2].map(i => <div key={i} className="h-16 skeleton-shimmer rounded-xl" />)}
                    </div>
                ) : attachedTools.length > 0 ? (
                    <div className="space-y-2">
                        {attachedTools.map((tool) => (
                            <div key={tool.id} className="group surface-card p-4 flex items-center justify-between hover:bg-bg-elevated transition-all">
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-lg bg-accent-indigo/10 border border-accent-indigo/15 flex items-center justify-center text-accent-indigo">
                                        {tool.type === 'http' ? <Globe size={16} /> : <Code2 size={16} />}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h5 className="text-sm font-semibold text-text-primary">{tool.name}</h5>
                                            <span className="text-[9px] px-1.5 py-0.5 rounded-md bg-white/5 text-text-disabled font-mono uppercase">{tool.type}</span>
                                        </div>
                                        <p className="text-[11px] text-text-muted truncate max-w-md">{tool.description}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleRemoveTool(tool.id)}
                                    className="p-2 rounded-md text-text-disabled hover:text-accent-red hover:bg-accent-red/10 transition-all opacity-0 group-hover:opacity-100"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="surface-card p-12 flex flex-col items-center text-center">
                        <Wrench size={28} className="text-text-disabled mb-3" />
                        <h5 className="text-sm font-semibold text-text-primary mb-1">No tools attached</h5>
                        <p className="text-xs text-text-muted">Add tools to extend your agent&apos;s capabilities.</p>
                    </div>
                )}
            </section>

            {/* Tool Selector Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="bg-bg-surface border-border-primary text-text-primary sm:max-w-2xl p-0 overflow-hidden shadow-2xl">
                    <DialogHeader className="p-6 pb-3">
                        <DialogTitle className="text-lg font-display font-bold flex items-center gap-2">
                            <Wrench className="text-accent-indigo" size={18} />
                            Tool Library
                        </DialogTitle>
                        <DialogDescription className="text-text-muted text-sm">
                            Browse tools or create custom integrations.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="px-6 mb-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-disabled" />
                            <Input placeholder="Search tools..." className="bg-bg-elevated border-border-primary pl-10 h-10 rounded-lg text-sm" />
                        </div>
                    </div>

                    <Tabs defaultValue="platform" className="bg-bg-surface">
                        <TabsList className="bg-transparent border-b border-border-primary w-full justify-start px-6 rounded-none h-auto pb-0">
                            <TabsTrigger value="platform" className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent-indigo data-[state=active]:bg-transparent pb-3 text-xs font-semibold uppercase tracking-wider text-text-muted data-[state=active]:text-text-primary">
                                Built-in
                            </TabsTrigger>
                            <TabsTrigger value="custom" className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent-indigo data-[state=active]:bg-transparent pb-3 text-xs font-semibold uppercase tracking-wider text-text-muted data-[state=active]:text-text-primary">
                                My Tools
                            </TabsTrigger>
                            <TabsTrigger value="create" className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent-indigo data-[state=active]:bg-transparent pb-3 text-xs font-semibold uppercase tracking-wider text-text-muted data-[state=active]:text-text-primary">
                                Create
                            </TabsTrigger>
                        </TabsList>
                        <div className="p-6 h-[380px] overflow-y-auto custom-scrollbar">
                            <TabsContent value="platform" className="m-0">
                                <div className="grid grid-cols-2 gap-3">
                                    {(tools?.filter(t => t.isPublic) || []).map((tool) => (
                                        <div key={tool.id} className="surface-card-hover p-4 flex flex-col justify-between h-36">
                                            <div>
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="w-8 h-8 rounded-lg bg-accent-indigo/10 flex items-center justify-center text-accent-indigo">
                                                        {tool.type === 'http' ? <Globe size={14} /> : <Code2 size={14} />}
                                                    </div>
                                                    <span className="text-[8px] px-1.5 py-0.5 rounded-md bg-white/5 text-text-disabled font-mono uppercase">{tool.type}</span>
                                                </div>
                                                <h6 className="text-sm font-semibold text-text-primary mb-0.5">{tool.name}</h6>
                                                <p className="text-[10px] text-text-muted line-clamp-2">{tool.description}</p>
                                            </div>
                                            <button
                                                onClick={() => handleAddTool(tool.id)}
                                                disabled={agent.toolIds?.includes(tool.id)}
                                                className={cn(
                                                    "w-full mt-3 h-8 text-[10px] font-semibold uppercase tracking-wider rounded-lg transition-all",
                                                    agent.toolIds?.includes(tool.id)
                                                        ? 'bg-accent-indigo/10 text-accent-indigo cursor-default'
                                                        : 'bg-accent-indigo hover:bg-accent-indigo/90 text-white active:scale-95'
                                                )}
                                            >
                                                {agent.toolIds?.includes(tool.id) ? '✓ Added' : 'Add to agent'}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </TabsContent>
                            <TabsContent value="custom" className="m-0">
                                <div className="grid grid-cols-2 gap-3">
                                    {(tools?.filter(t => !t.isPublic) || []).length > 0 ? (
                                        tools?.filter(t => !t.isPublic).map((tool) => (
                                            <div key={tool.id} className="surface-card-hover p-4 flex flex-col justify-between h-36">
                                                <div>
                                                    <h6 className="text-sm font-semibold text-text-primary mb-0.5">{tool.name}</h6>
                                                    <p className="text-[10px] text-text-muted line-clamp-2">{tool.description}</p>
                                                </div>
                                                <button
                                                    onClick={() => handleAddTool(tool.id)}
                                                    className="w-full mt-3 h-8 text-[10px] font-semibold uppercase tracking-wider rounded-lg bg-accent-indigo hover:bg-accent-indigo/90 text-white active:scale-95 transition-all"
                                                >
                                                    Add to agent
                                                </button>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="col-span-2 py-12 flex flex-col items-center text-center">
                                            <Code2 size={28} className="text-text-disabled mb-3" />
                                            <p className="text-sm text-text-muted">No custom tools created yet</p>
                                        </div>
                                    )}
                                </div>
                            </TabsContent>
                            <TabsContent value="create" className="m-0">
                                <div className="grid grid-cols-2 gap-4">
                                    <button className="surface-card-hover p-6 flex flex-col items-center text-center group" onClick={() => toast.info('HTTP tool creator opening...')}>
                                        <div className="w-14 h-14 rounded-2xl bg-accent-indigo/10 flex items-center justify-center text-accent-indigo mb-4 group-hover:scale-110 transition-transform">
                                            <Globe size={28} />
                                        </div>
                                        <h5 className="font-bold text-text-primary mb-1">HTTP API</h5>
                                        <p className="text-[11px] text-text-muted">Connect to any REST endpoint</p>
                                    </button>
                                    <button className="surface-card-hover p-6 flex flex-col items-center text-center group" onClick={() => toast.info('Sandbox tool creator opening...')}>
                                        <div className="w-14 h-14 rounded-2xl bg-violet-500/10 flex items-center justify-center text-violet-400 mb-4 group-hover:scale-110 transition-transform">
                                            <Code2 size={28} />
                                        </div>
                                        <h5 className="font-bold text-text-primary mb-1">JavaScript</h5>
                                        <p className="text-[11px] text-text-muted">Write sandboxed V8 logic</p>
                                    </button>
                                </div>
                            </TabsContent>
                        </div>
                    </Tabs>
                </DialogContent>
            </Dialog>
        </div>
    )
}
