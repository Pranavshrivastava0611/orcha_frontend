'use client'

import React, { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Activity, CheckCircle2, XCircle, Clock, Search, Filter, Download, ExternalLink, ChevronRight, ChevronDown, Bot, Zap, Timer, Cpu, ShieldCheck, ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useAgent } from '@/hooks/useAgents'
import { useRunLogs } from '@/hooks/useRunLogs'
import { motion, AnimatePresence } from 'framer-motion'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function RunLogsPage() {
    const { id } = useParams()
    const router = useRouter()
    const { data: agent } = useAgent(id as string)
    const { data: logs } = useRunLogs(id as string)
    const [selectedRun, setSelectedRun] = useState<string | null>(null)

    const stats = [
        { name: 'Total Runs', value: logs?.length || 0, icon: Activity, color: 'text-indigo-400' },
        { name: 'Success Rate', value: '98.5%', icon: CheckCircle2, color: 'text-emerald-400' },
        { name: 'Avg Duration', value: '1.2s', icon: Timer, color: 'text-violet-400' },
        { name: 'Total Tokens', value: '2.4M', icon: Cpu, color: 'text-cyan-400' },
    ]

    const mockRuns = [
        { id: 'run-9021', status: 'success', trigger: 'SIMULATOR', duration: '1.4s', tokens: '1,204', started: '2m ago' },
        { id: 'run-9020', status: 'success', trigger: 'SCHEDULED', duration: '0.8s', tokens: '450', started: '17m ago' },
        { id: 'run-9019', status: 'failed', trigger: 'SIMULATOR', duration: '4.2s', tokens: '3,812', started: '1h ago' },
        { id: 'run-9018', status: 'success', trigger: 'WEBHOOK', duration: '1.1s', tokens: '890', started: '2h ago' },
    ]

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" className="w-8 h-8 hover:bg-white/5" onClick={() => router.push(`/agents/${id}`)}>
                        <ChevronLeft size={20} />
                    </Button>
                    <div>
                        <h2 className="text-2xl font-bold flex items-center gap-2"><Activity className="text-indigo-400" /> Run Logs</h2>
                        <p className="text-sm text-gray-500 font-medium">Monitoring traces for <span className="text-gray-300">&quot;{agent?.name}&quot;</span></p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="bg-transparent border-[#2a2a4a] hover:bg-white/5 gap-2 font-bold"><Download size={14} /> Export</Button>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Live</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                    <motion.div key={stat.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                        <Card className="bg-[#1a1a2e] border-[#2a2a4a] text-white">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                                    <span className="text-[10px] text-gray-600 font-bold uppercase">Last 30d</span>
                                </div>
                                <h3 className="text-3xl font-bold font-mono tracking-tighter">{stat.value}</h3>
                                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{stat.name}</p>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <Card className="bg-[#1a1a2e] border-[#2a2a4a] text-white overflow-hidden shadow-2xl">
                <CardHeader className="border-b border-[#2a2a4a] py-4 px-6">
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-sm font-bold uppercase tracking-widest text-gray-500">Recent Events</CardTitle>
                        <div className="flex items-center gap-3">
                            <div className="relative w-48 hidden sm:block">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-600" />
                                <input type="text" placeholder="Filter runs..." className="w-full bg-[#0f0f1a] border border-[#2a2a4a] rounded-lg pl-8 p-1.5 text-xs text-gray-400 focus:outline-none focus:border-indigo-500/50" />
                            </div>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader className="bg-[#111122]">
                            <TableRow className="hover:bg-transparent border-[#2a2a4a]">
                                <TableHead className="text-[10px] font-bold uppercase tracking-widest text-[#555a7a] pl-6">Status</TableHead>
                                <TableHead className="text-[10px] font-bold uppercase tracking-widest text-[#555a7a]">Trigger</TableHead>
                                <TableHead className="text-[10px] font-bold uppercase tracking-widest text-[#555a7a]">Duration</TableHead>
                                <TableHead className="text-[10px] font-bold uppercase tracking-widest text-[#555a7a]">Tokens</TableHead>
                                <TableHead className="text-[10px] font-bold uppercase tracking-widest text-[#555a7a]">Started</TableHead>
                                <TableHead className="text-right text-[10px] font-bold uppercase tracking-widest text-[#555a7a] pr-6">Trace</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockRuns.map((run) => (
                                <React.Fragment key={run.id}>
                                    <TableRow className={`border-[#2a2a4a]/30 transition-all cursor-pointer group ${selectedRun === run.id ? 'bg-indigo-500/5' : 'hover:bg-white/5'}`} onClick={() => setSelectedRun(selectedRun === run.id ? null : run.id)}>
                                        <TableCell className="pl-6 font-mono font-bold text-xs">
                                            <div className="flex items-center gap-2">
                                                {run.status === 'success' ? <CheckCircle2 size={12} className="text-emerald-500" /> : <XCircle size={12} className="text-red-500" />}
                                                <span className={run.status === 'success' ? 'text-emerald-500/80' : 'text-red-500/80'}>{run.id}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell><Badge className="bg-[#0f0f1a] border-[#333355] text-[9px] uppercase font-bold text-gray-500 tracking-wider">{run.trigger}</Badge></TableCell>
                                        <TableCell className="font-mono text-[11px] text-gray-500">{run.duration}</TableCell>
                                        <TableCell className="font-mono text-[11px] text-gray-500">{run.tokens}</TableCell>
                                        <TableCell className="text-[11px] text-gray-500">{run.started}</TableCell>
                                        <TableCell className="text-right pr-6">
                                            <Button variant="ghost" size="icon" className="w-8 h-8 text-gray-700 group-hover:text-white">
                                                {selectedRun === run.id ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                    <AnimatePresence>
                                        {selectedRun === run.id && (
                                            <TableRow className="border-[#2a2a4a]/50 bg-black/20 hover:bg-black/20">
                                                <TableCell colSpan={6} className="p-0">
                                                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="p-8 space-y-4">
                                                        <h5 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest pl-2 border-l-2 border-indigo-500">Full Trace</h5>
                                                        <div className="space-y-3 pl-2">
                                                            {[
                                                                { type: 'agent', name: 'Supervisor', ms: '120ms', icon: Bot },
                                                                { type: 'tool', name: 'Web Search', ms: '450ms', icon: ShieldCheck },
                                                                { type: 'agent', name: 'Writer', ms: '280ms', icon: Bot },
                                                            ].map((step, si) => (
                                                                <div key={si} className="flex items-start gap-4">
                                                                    <div className="flex flex-col items-center">
                                                                        <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#2a2a4a] text-indigo-400"><step.icon size={16} /></div>
                                                                        {si < 2 && <div className="w-px h-12 bg-[#2a2a4a]" />}
                                                                    </div>
                                                                    <div className="flex-1 bg-[#1a1a2e] border border-[#2a2a4a] rounded-xl p-4">
                                                                        <div className="flex items-center justify-between mb-2">
                                                                            <div className="flex items-center gap-3">
                                                                                <span className="text-xs font-bold text-gray-200">{step.name}</span>
                                                                                <Badge className="bg-white/5 text-gray-500 border-0 text-[8px] uppercase">{step.type}</Badge>
                                                                            </div>
                                                                            <div className="flex items-center gap-3">
                                                                                <span className="font-mono text-[10px] text-gray-600">{step.ms}</span>
                                                                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                                                            </div>
                                                                        </div>
                                                                        <div className="grid grid-cols-2 gap-3 mt-4">
                                                                            <div className="bg-[#0f0f1a] p-3 rounded-lg border border-[#23233a] font-mono text-[9px] text-gray-400">
                                                                                <span className="text-gray-600 block mb-1 uppercase font-bold tracking-widest opacity-50">Input</span>
                                                                                {`{"query":"AI news","region":"US"}`}
                                                                            </div>
                                                                            <div className="bg-[#0f0f1a] p-3 rounded-lg border border-[#23233a] font-mono text-[9px] text-emerald-400/70">
                                                                                <span className="text-gray-600 block mb-1 uppercase font-bold tracking-widest opacity-50">Output</span>
                                                                                {`{"results":"Latest developments..."}`}
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                            <div className="flex items-center gap-4 pl-1">
                                                                <CheckCircle2 size={12} className="text-emerald-500" />
                                                                <span className="text-[10px] font-bold text-gray-700 uppercase tracking-widest">Pipeline complete</span>
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </AnimatePresence>
                                </React.Fragment>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
