'use client'

import React, { useState } from 'react'
import {
    Plus,
    Search,
    Wrench,
    Globe,
    Code2,
    Cpu,
    ShieldCheck,
    LayoutGrid,
    X,
    Play,
    Settings2,
    Trash2,
    ExternalLink,
    Loader2,
    Mail,
    Send,
    PlusCircle,
    Sparkles,
    CheckCircle2,
    ChevronLeft
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { useTools, useCreateHttpTool, useCreateSandboxTool } from '@/hooks/useTools'
import { useUpdateAgent } from '@/hooks/useAgents'
import { toast } from 'sonner'
import Editor from '@monaco-editor/react'
import { Agent, Tool } from '@/types'

export function ToolsPanel({ agent }: { agent: Agent }) {
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const { data: tools, isLoading } = useTools()
    const updateAgent = useUpdateAgent(agent.id)

    const handleRemoveTool = async (toolId: string) => {
        const newToolIds = (agent.toolIds || []).filter(id => id !== toolId)
        try {
            await updateAgent.mutateAsync({ toolIds: newToolIds })
            toast.success('Tool removed')
        } catch (e) {
            toast.error('Failed to remove tool')
        }
    }

    const handleAddTool = async (toolId: string) => {
        if (agent.toolIds?.includes(toolId)) {
            toast.info('Tool already attached')
            return
        }
        const newToolIds = [...(agent.toolIds || []), toolId]
        try {
            await updateAgent.mutateAsync({ toolIds: newToolIds })
            toast.success('Tool added')
            setIsDialogOpen(false)
        } catch (e) {
            toast.error('Failed to add tool')
        }
    }

    const attachedTools = tools?.filter(t => agent.toolIds?.includes(t.id)) || []

    const popularTools = [
        { name: 'Analyze CSV Data', icon: LayoutGrid },
        { name: 'Web Search', icon: Globe },
        { name: 'Send Email', icon: Mail },
        { name: 'Extract Webpage', icon: ExternalLink },
        { name: 'Send Telegram', icon: Send },
        { name: 'Generate Image', icon: Sparkles },
    ]

    return (
        <div className="space-y-12">
            {/* Execution Trace (Simulated) */}
            <section>
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6 flex items-center gap-2">
                    Execution trace
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </h3>
                <div className="flex flex-wrap gap-2">
                    {['t-1', 't-2', 't-3'].map((id, i) => (
                        <div
                            key={id}
                            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border bg-white/5 text-[11px] font-bold ${i < 2 ? 'border-emerald-500/30 text-emerald-400' : 'border-gray-500/20 text-gray-500 animate-pulse'
                                }`}
                        >
                            <ShieldCheck size={12} />
                            <span>WEB_SEARCH_{id}</span>
                            <span className="text-[9px] opacity-60 ml-1">{i < 2 ? '230ms' : 'RUNNING'}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Main Tools Actions */}
            <section className="space-y-6">
                <div className="flex flex-col sm:flex-row items-center gap-3">
                    <Button
                        className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 font-bold px-8 h-12 rounded-xl shadow-xl shadow-indigo-600/10 gap-2"
                        onClick={() => setIsDialogOpen(true)}
                    >
                        <PlusCircle size={20} />
                        Add tool
                    </Button>
                    <Button
                        variant="outline"
                        className="w-full sm:w-auto border-[#2a2a4a] bg-transparent hover:bg-white/5 font-bold px-8 h-12 rounded-xl text-gray-500"
                        onClick={() => toast.info('MCP support coming soon!')}
                    >
                        <Cpu size={20} />
                        Add MCP
                    </Button>
                </div>

                <div className="flex flex-wrap gap-2">
                    {popularTools.map((t) => (
                        <button
                            key={t.name}
                            className="px-3 py-1.5 bg-white/5 border border-white/5 rounded-lg text-[11px] font-medium text-gray-400 hover:text-white hover:border-indigo-500/50 hover:bg-indigo-500/10 transition-all flex items-center gap-2"
                            onClick={() => toast.info(`Adding ${t.name}...`)}
                        >
                            <t.icon size={12} />
                            {t.name}
                        </button>
                    ))}
                </div>
            </section>

            {/* Attached Tools List */}
            <section>
                <h4 className="text-sm font-bold border-b border-[#2a2a4a] pb-4 mb-6">Attached tools</h4>
                {isLoading ? (
                    <div className="space-y-2">
                        {[1, 2].map(i => <div key={i} className="h-16 bg-white/5 rounded-xl border border-white/5 animate-pulse" />)}
                    </div>
                ) : attachedTools.length > 0 ? (
                    <div className="grid grid-cols-1 gap-3">
                        {attachedTools.map((tool) => (
                            <div key={tool.id} className="group p-4 bg-[#1a1a2e] border border-[#2a2a4a] rounded-xl flex items-center justify-between hover:bg-[#1f1f3a] transition-all">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                                        {tool.type === 'http' ? <Globe size={20} /> : <Code2 size={20} />}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h5 className="font-bold text-gray-200">{tool.name}</h5>
                                            <Badge className="bg-white/5 text-gray-500 border-0 text-[9px] uppercase hover:bg-white/5 font-mono">
                                                {tool.type}
                                            </Badge>
                                        </div>
                                        <p className="text-xs text-gray-500 truncate max-w-md">{tool.description}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                    <Button variant="ghost" size="icon" className="w-8 h-8 text-gray-500 hover:text-white hover:bg-white/5">
                                        <Settings2 size={16} />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="w-8 h-8 text-gray-500 hover:text-red-400 hover:bg-white/5"
                                        onClick={() => handleRemoveTool(tool.id)}
                                    >
                                        <Trash2 size={16} />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="p-12 border-2 border-dashed border-[#2a2a4a] rounded-2xl flex flex-col items-center justify-center text-center">
                        <Wrench size={40} className="text-gray-700 mb-4" />
                        <h5 className="text-gray-400 font-bold mb-1">No tools attached</h5>
                        <p className="text-gray-600 text-xs">Add tools to give your agent superpowers.</p>
                    </div>
                )}
            </section>

            <ToolSelectorDialog
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onAdd={handleAddTool}
                tools={tools || []}
                attachedIds={agent.toolIds || []}
            />
        </div>
    )
}

function ToolSelectorDialog({ open, onOpenChange, onAdd, tools, attachedIds }: { open: boolean, onOpenChange: (o: boolean) => void, onAdd: (id: string) => void, tools: Tool[], attachedIds: string[] }) {
    const [activeTab, setActiveTab] = useState('platform')

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="bg-[#1a1a2e] border-[#2a2a4a] text-white sm:max-w-3xl p-0 overflow-hidden shadow-2xl">
                <DialogHeader className="p-8 pb-4">
                    <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                        <Wrench className="text-indigo-400" />
                        Choose tool
                    </DialogTitle>
                    <DialogDescription>
                        Enable pre-built capabilities or create custom serverless logic.
                    </DialogDescription>
                </DialogHeader>

                <div className="px-8 mb-6">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <Input
                            placeholder="Search tools..."
                            className="bg-[#0f0f1a] border-[#2a2a4a] pl-10 h-10 rounded-lg text-sm"
                        />
                    </div>
                </div>

                <Tabs value={activeTab} onValueChange={setActiveTab} className="bg-[#1a1a2e]">
                    <TabsList className="bg-transparent border-b border-[#2a2a4a] w-full justify-start px-8 rounded-none h-auto pb-0">
                        <TabsTrigger value="platform" className="rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-500 data-[state=active]:bg-transparent pb-3 text-xs font-bold uppercase tracking-widest text-gray-500 data-[state=active]:text-white">Platform</TabsTrigger>
                        <TabsTrigger value="custom" className="rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-500 data-[state=active]:bg-transparent pb-3 text-xs font-bold uppercase tracking-widest text-gray-500 data-[state=active]:text-white">My Tools</TabsTrigger>
                        <TabsTrigger value="create" className="rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-500 data-[state=active]:bg-transparent pb-3 text-xs font-bold uppercase tracking-widest text-gray-500 data-[state=active]:text-white">Create New</TabsTrigger>
                    </TabsList>

                    <div className="p-8 h-[400px] overflow-y-auto">
                        <TabsContent value="platform" className="m-0">
                            <div className="grid grid-cols-2 gap-4">
                                {tools.filter(t => t.isPublic).map((tool) => (
                                    <ToolGridCard key={tool.id} tool={tool} onAdd={onAdd} isAttached={attachedIds.includes(tool.id)} />
                                ))}
                            </div>
                        </TabsContent>
                        <TabsContent value="custom" className="m-0">
                            <div className="grid grid-cols-2 gap-4">
                                {tools.filter(t => !t.isPublic).length > 0 ? (
                                    tools.filter(t => !t.isPublic).map((tool) => (
                                        <ToolGridCard key={tool.id} tool={tool} onAdd={onAdd} isAttached={attachedIds.includes(tool.id)} />
                                    ))
                                ) : (
                                    <div className="col-span-2 py-12 flex flex-col items-center justify-center text-center opacity-50">
                                        <Code2 size={40} className="mb-4" />
                                        <p className="text-sm font-medium">No custom tools created yet</p>
                                    </div>
                                )}
                            </div>
                        </TabsContent>
                        <TabsContent value="create" className="m-0">
                            <CreateToolForms />
                        </TabsContent>
                    </div>
                </Tabs>
            </DialogContent>
        </Dialog>
    )
}

function ToolGridCard({ tool, onAdd, isAttached }: { tool: Tool, onAdd: (id: string) => void, isAttached: boolean }) {
    return (
        <div className="p-4 bg-[#0f0f1a] border border-[#2a2a4a] rounded-xl hover:border-indigo-500/30 transition-all flex flex-col justify-between h-40">
            <div>
                <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                        {tool.type === 'http' ? <Globe size={18} /> : <Code2 size={18} />}
                    </div>
                    <Badge variant="outline" className="border-[#2a2a4a] text-[9px] uppercase font-mono">{tool.type}</Badge>
                </div>
                <h6 className="font-bold text-gray-200 text-sm mb-1">{tool.name}</h6>
                <p className="text-[11px] text-gray-500 line-clamp-2">{tool.description}</p>
            </div>
            <Button
                variant={isAttached ? "ghost" : "default"}
                className={`w-full mt-4 h-8 text-[11px] font-bold uppercase tracking-wider ${isAttached ? 'bg-indigo-500/10 text-indigo-400' : 'bg-indigo-600 hover:bg-indigo-700'}`}
                onClick={() => onAdd(tool.id)}
                disabled={isAttached}
            >
                {isAttached ? <CheckCircle2 size={14} className="mr-2" /> : <Plus size={14} className="mr-2" />}
                {isAttached ? 'Attached' : 'Add to agent'}
            </Button>
        </div>
    )
}

function CreateToolForms() {
    const [createType, setCreateType] = useState<'http' | 'sandbox' | null>(null)

    if (!createType) {
        return (
            <div className="grid grid-cols-2 gap-4 h-full">
                <button
                    onClick={() => setCreateType('http')}
                    className="border-2 border-white/5 bg-white/5 hover:bg-indigo-500/5 hover:border-indigo-500/30 rounded-2xl p-6 flex flex-col items-center justify-center text-center transition-all group"
                >
                    <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4 group-hover:scale-110 transition-transform">
                        <Globe size={32} />
                    </div>
                    <h5 className="font-bold text-lg mb-2">HTTP Tool</h5>
                    <p className="text-xs text-gray-500">Connect to any external REST API endpoint via webhook.</p>
                </button>
                <button
                    onClick={() => setCreateType('sandbox')}
                    className="border-2 border-white/5 bg-white/5 hover:bg-indigo-500/5 hover:border-indigo-500/30 rounded-2xl p-6 flex flex-col items-center justify-center text-center transition-all group"
                >
                    <div className="w-16 h-16 rounded-2xl bg-violet-500/20 flex items-center justify-center text-violet-400 mb-4 group-hover:scale-110 transition-transform">
                        <Code2 size={32} />
                    </div>
                    <h5 className="font-bold text-lg mb-2">Sandbox Tool</h5>
                    <p className="text-xs text-gray-500">Write custom JavaScript logic in a secure serverless environment.</p>
                </button>
            </div>
        )
    }

    if (createType === 'http') {
        return (
            <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                    <h5 className="font-bold flex items-center gap-2">
                        <button onClick={() => setCreateType(null)} className="text-gray-500 hover:text-white mr-2">
                            <ChevronLeft size={18} />
                        </button>
                        Create HTTP Tool
                    </h5>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-tighter">Tool Name</label>
                        <Input placeholder="e.g. Weather API" className="bg-[#0f0f1a] border-[#2a2a4a]" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-tighter">Method</label>
                        <Input placeholder="POST" className="bg-[#0f0f1a] border-[#2a2a4a]" />
                    </div>
                    <div className="col-span-2 space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-tighter">Endpoint URL</label>
                        <Input placeholder="https://api.example.com/data" className="bg-[#0f0f1a] border-[#2a2a4a]" />
                    </div>
                </div>
                <Button className="w-full bg-indigo-600 hover:bg-indigo-700 font-bold mt-8 h-12">Save tool</Button>
            </div>
        )
    }

    return (
        <div className="space-y-6 flex flex-col h-full -mt-2">
            <div className="flex items-center justify-between">
                <h5 className="font-bold flex items-center gap-2">
                    <button onClick={() => setCreateType(null)} className="text-gray-500 hover:text-white mr-2">
                        <ChevronLeft size={18} />
                    </button>
                    Sandbox JavaScript
                </h5>
                <Badge className="bg-emerald-500/20 text-emerald-400 border-0 text-[10px]">v1.0.0 (Node 20)</Badge>
            </div>

            <div className="border border-[#2a2a4a] rounded-xl overflow-hidden flex-1 min-h-[250px] shadow-2xl">
                <Editor
                    height="250px"
                    defaultLanguage="javascript"
                    defaultValue={`// input = whatever the agent passes to this tool\n// return an object with your result\nfunction run(input) {\n  return { \n    result: input.value,\n    timestamp: new Date().toISOString()\n  }\n}`}
                    theme="vs-dark"
                    options={{
                        fontSize: 13,
                        minimap: { enabled: false },
                        padding: { top: 20 },
                        scrollBeyondLastLine: false,
                        lineNumbers: "on",
                        glyphMargin: false,
                        folding: false,
                        lineDecorationsWidth: 0,
                        lineNumbersMinChars: 3
                    }}
                />
            </div>

            <div className="flex items-center gap-3">
                <Button variant="outline" className="flex-1 bg-transparent border-[#2a2a4a] hover:bg-white/5 font-bold h-11 gap-2">
                    <Play size={16} />
                    Test run
                </Button>
                <Button className="flex-[2] bg-indigo-600 hover:bg-indigo-700 font-bold h-11">
                    Save sandbox tool
                </Button>
            </div>
        </div>
    )
}
