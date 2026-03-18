'use client'

import React, { useState } from 'react'
import { Search, Plus, Globe, Code2, Cpu, Database, ShieldCheck, Zap, ExternalLink, ChevronRight, Lock, LayoutGrid } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardHeader, CardContent, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { motion, AnimatePresence } from 'framer-motion'
import { useTools } from '@/hooks/useTools'

export default function ToolsLibraryPage() {
    const { data: tools, isLoading } = useTools()
    const [search, setSearch] = useState('')
    const [activeTab, setActiveTab] = useState('all')

    const categories = [
        { id: 'all', label: 'All Tools', icon: LayoutGrid },
        { id: 'automation', label: 'Automation', icon: Zap },
        { id: 'search', label: 'Search', icon: Globe },
        { id: 'dev', label: 'Developer', icon: Code2 },
        { id: 'data', label: 'Data', icon: Database },
    ]

    const filteredTools = tools?.filter((t: any) =>
        (activeTab === 'all' || (t.tags && t.tags.includes(activeTab))) &&
        (t.name.toLowerCase().includes(search.toLowerCase()) || t.description.toLowerCase().includes(search.toLowerCase()))
    )

    return (
        <div className="space-y-12 pb-20">
            <section>
                <div className="relative overflow-hidden bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1a] to-[#2a2a4a] border border-[#2a2a4a] rounded-3xl p-12 lg:p-16">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
                    <div className="relative z-10 max-w-3xl">
                        <Badge className="bg-indigo-600/20 text-indigo-400 border-indigo-500/20 mb-6 px-4 py-1.5 rounded-full uppercase font-bold tracking-widest text-xs">Toolbox</Badge>
                        <h2 className="text-4xl lg:text-5xl font-extrabold mb-6 tracking-tight leading-tight">
                            Expand your agent&apos;s <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400">capabilities</span>
                        </h2>
                        <p className="text-gray-400 text-lg mb-10 leading-relaxed max-w-xl">Browse our curated library of pre-built tools or create your own custom serverless functions.</p>
                        <div className="flex flex-col sm:flex-row items-center gap-4">
                            <div className="relative w-full sm:w-96 group">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-indigo-400" />
                                <Input placeholder="Search for capabilities..." className="h-14 pl-12 bg-white/5 border-white/10 text-lg focus:border-indigo-500/50 rounded-2xl w-full" value={search} onChange={(e) => setSearch(e.target.value)} />
                            </div>
                            <Button className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 font-bold px-10 h-14 rounded-2xl text-lg shadow-2xl shadow-indigo-600/20 gap-2"><Plus size={20} /> Create Tool</Button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="space-y-8">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                    <TabsList className="bg-transparent border-b border-[#2a2a4a] w-full justify-start rounded-none h-auto p-0 gap-8">
                        {categories.map((c) => (
                            <TabsTrigger key={c.id} value={c.id} className="rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-500 data-[state=active]:bg-transparent pb-4 text-sm font-bold uppercase tracking-widest text-gray-500 data-[state=active]:text-white gap-2">
                                <c.icon size={16} /> {c.label}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                    <div className="mt-10">
                        {isLoading ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="h-64 bg-[#1a1a2e] border border-[#2a2a4a] rounded-2xl animate-pulse" />)}
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                <AnimatePresence>
                                    {filteredTools?.map((tool: any, i: number) => (
                                        <motion.div key={tool.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                                            <Card className="bg-[#1a1a2e] border-[#2a2a4a] hover:border-indigo-500/30 transition-all flex flex-col h-full group">
                                                <CardHeader className="p-6">
                                                    <div className="flex items-center justify-between mb-4">
                                                        <div className="w-12 h-12 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                                                            {tool.type === 'http' ? <Globe size={24} /> : <Code2 size={24} />}
                                                        </div>
                                                        <Badge className="bg-white/5 text-gray-600 border-0 text-[10px] uppercase font-mono">{tool.type}</Badge>
                                                    </div>
                                                    <CardTitle className="text-xl font-bold group-hover:text-indigo-400 transition-colors">{tool.name}</CardTitle>
                                                    <CardDescription className="text-gray-500 text-sm line-clamp-2 mt-2 h-10">{tool.description}</CardDescription>
                                                </CardHeader>
                                                <CardFooter className="p-6 pt-0 mt-auto flex items-center justify-between">
                                                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-600 uppercase"><ShieldCheck size={14} className="text-emerald-500/50" /> Verified</div>
                                                    <Button variant="ghost" className="text-indigo-400 hover:text-indigo-300 h-8 px-3 gap-2 text-xs font-bold">Details <ChevronRight size={14} /></Button>
                                                </CardFooter>
                                            </Card>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        )}
                    </div>
                </Tabs>
            </section>

            <section>
                <div className="flex items-center justify-between mb-8 border-b border-[#2a2a4a] pb-6">
                    <div>
                        <h3 className="text-2xl font-bold flex items-center gap-3"><Cpu className="text-cyan-400" /> MCP Servers</h3>
                        <p className="text-sm text-gray-500 mt-1">Connect directly to local systems via Model Context Protocol.</p>
                    </div>
                    <Button variant="outline" className="border-[#2a2a4a] bg-transparent hover:bg-white/5 font-bold gap-2">Documentation <ExternalLink size={16} /></Button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <Card className="bg-[#1a1a2e] border-dashed border-[#2a2a4a] border-2 group">
                        <div className="p-8 flex items-center gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0"><Plus size={32} /></div>
                            <div><h4 className="text-lg font-bold">Add local MCP Server</h4><p className="text-sm text-gray-500">Connect local tools, files, and databases via SSE.</p></div>
                            <Button className="ml-auto bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 border border-indigo-500/20 font-bold h-10 px-6 rounded-xl">Add server</Button>
                        </div>
                    </Card>
                    <div className="p-8 flex flex-col items-center justify-center text-center opacity-40">
                        <Lock size={20} className="text-gray-700 mb-4" />
                        <h5 className="font-bold text-gray-600 mb-1">Advanced Security</h5>
                        <p className="text-xs text-gray-600 max-w-xs">Local MCP servers require AgentOS Bridge. Coming in v1.2</p>
                    </div>
                </div>
            </section>
        </div>
    )
}
