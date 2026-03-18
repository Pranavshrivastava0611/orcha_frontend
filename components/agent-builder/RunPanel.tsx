'use client'

import React, { useState, useRef, useEffect } from 'react'
import {
    Send,
    Bot,
    User,
    Loader2,
    Zap,
    ShieldCheck,
    Copy,
    RefreshCcw,
    Terminal,
    Play,
    PlayCircle,
    AlertTriangle,
    Rocket,
    CheckCircle2,
    Settings,
    ChevronRight,
    MonitorPlay,
    ArrowDown
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Agent } from '@/types'
import { useRunAgent, usePublishAgent } from '@/hooks/useAgents'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'

interface Message {
    id: string
    role: 'user' | 'agent' | 'system' | 'tool'
    content: string
    timestamp: string
    toolName?: string
    status?: 'success' | 'failed' | 'running'
}

export function RunPanel({ agent }: { agent: Agent }) {
    const [messages, setMessages] = useState<Message[]>([])
    const [input, setInput] = useState('')
    const [isTyping, setIsTyping] = useState(false)
    const scrollRef = useRef<HTMLDivElement>(null)

    const runAgent = useRunAgent(agent.id)
    const publishAgent = usePublishAgent(agent.id)

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTo({
                top: scrollRef.current.scrollHeight,
                behavior: 'smooth'
            })
        }
    }, [messages, isTyping])

    const handleSend = async () => {
        if (!input.trim() || isTyping) return

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }

        setMessages(prev => [...prev, userMessage])
        setInput('')
        setIsTyping(true)

        try {
            const response = await runAgent.mutateAsync(input)

            // Simulate tool calls if any... (simplified)
            if (response.toolCalls) {
                response.toolCalls.forEach((t: any) => {
                    setMessages(prev => [...prev, {
                        id: `tool-${Date.now()}`,
                        role: 'tool',
                        toolName: t.name,
                        content: `Called tool ${t.name}`,
                        status: 'success',
                        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    }])
                })
            }

            const agentMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'agent',
                content: response.content || response.message || "Failed to get response",
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
            setMessages(prev => [...prev, agentMessage])
        } catch (e: any) {
            toast.error(e.message || 'Run failed')
            setMessages(prev => [...prev, {
                id: `err-${Date.now()}`,
                role: 'system',
                content: `Execution error: ${e.message || 'Check logs for details'}`,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }])
        } finally {
            setIsTyping(false)
        }
    }

    const handlePublish = async () => {
        try {
            await publishAgent.mutateAsync()
            toast.success('Agent published successfully')
        } catch (e) {
            toast.error('Failed to publish')
        }
    }

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'published': return <Badge className="bg-emerald-500 text-white border-0 text-[9px] uppercase font-bold py-0.5 px-1.5 rounded tracking-widest border border-emerald-500/20">Active</Badge>
            case 'paused': return <Badge className="bg-amber-500 text-white border-0 text-[10px] uppercase font-bold h-4">Paused</Badge>
            case 'draft': return <Badge className="bg-gray-500 text-white border-0 text-[9px] uppercase font-bold py-0.5 px-1.5 rounded tracking-widest border border-gray-500/20">Draft</Badge>
            default: return null
        }
    }

    return (
        <div className="flex-1 flex flex-col h-full bg-[#0f0f1a] relative">
            {/* Run Header */}
            <header className="h-14 border-b border-[#2a2a4a] bg-[#1a1a2e]/20 flex items-center justify-between px-6 shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                        <Bot size={18} />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold flex items-center gap-2">
                            {agent.name}
                            {getStatusBadge(agent.status)}
                        </h3>
                        <p className="text-[10px] text-gray-500 tracking-wider uppercase font-bold">Simulator mode</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="w-8 h-8 text-gray-500 hover:text-indigo-400" onClick={() => setMessages([])}>
                        <RefreshCcw size={16} />
                    </Button>
                    <Button variant="ghost" size="icon" className="w-8 h-8 text-gray-500" onClick={() => toast.info('Monitoring settings...')}>
                        <Settings size={16} />
                    </Button>
                </div>
            </header>

            {/* Messages Area */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
                style={{ scrollbarWidth: 'thin' }}
            >
                {messages.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-center p-8 opacity-40">
                        <div className="w-20 h-20 rounded-3xl bg-indigo-500/5 border border-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6 border-dashed">
                            <PlayCircle size={40} strokeWidth={1} />
                        </div>
                        <h4 className="text-lg font-bold mb-2">Ready to run</h4>
                        <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
                            Type a message to start a simulated execution of this agent.
                        </p>
                    </div>
                )}

                <AnimatePresence>
                    {messages.map((m) => (
                        <motion.div
                            key={m.id}
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            className={`flex flex-col ${m.role === 'user' ? 'items-end' :
                                    m.role === 'tool' || m.role === 'system' ? 'items-center' : 'items-start'
                                }`}
                        >
                            {m.role === 'tool' ? (
                                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/5 text-[11px] font-bold text-indigo-400 my-2">
                                    <ShieldCheck size={12} />
                                    <span>Used {m.toolName}</span>
                                    <ChevronRight size={10} className="text-indigo-600" />
                                </div>
                            ) : m.role === 'system' ? (
                                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-[11px] text-red-400 my-4 font-bold uppercase tracking-widest">
                                    <AlertTriangle size={14} />
                                    {m.content}
                                </div>
                            ) : (
                                <div className={`max-w-[85%] group`}>
                                    <div className="flex items-center gap-2 mb-1 px-1">
                                        <span className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">
                                            {m.role === 'user' ? 'You' : agent.name}
                                        </span>
                                        <span className="text-[10px] text-gray-700 font-mono">{m.timestamp}</span>
                                    </div>
                                    <div className={`p-4 rounded-xl text-sm leading-relaxed ${m.role === 'user'
                                            ? 'bg-indigo-600 text-white rounded-tr-none'
                                            : 'bg-[#1a1a2e] border border-[#2a2a4a] text-gray-200 rounded-tl-none shadow-xl'
                                        }`}>
                                        {m.content}
                                    </div>
                                    <div className={`flex items-center gap-4 mt-1 px-2 opacity-0 group-hover:opacity-100 transition-all ${m.role === 'user' ? 'justify-end' : ''}`}>
                                        <button className="text-[10px] text-gray-600 hover:text-white flex items-center gap-1 transition-colors">
                                            <Copy size={10} />
                                            <span>Copy</span>
                                        </button>
                                        {m.role === 'agent' && (
                                            <button className="text-[10px] text-gray-600 hover:text-indigo-400 flex items-center gap-1 transition-colors">
                                                <RefreshCcw size={10} />
                                                <span>Regenerate</span>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </AnimatePresence>

                {isTyping && (
                    <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col items-start"
                    >
                        <div className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter mb-1 px-1">{agent.name}</div>
                        <div className="bg-[#1a1a2e] border border-[#2a2a4a] rounded-xl rounded-tl-none px-4 py-3 flex gap-1.5 items-center">
                            <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                            <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                            <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Warning Banner for Drafts */}
            {agent.status === 'draft' && (
                <div className="bg-amber-500/10 border-y border-amber-500/20 px-6 py-3 flex items-center justify-between z-10">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
                            <AlertTriangle size={18} />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-amber-200 uppercase tracking-widest">Agent not published</p>
                            <p className="text-[10px] text-amber-400/80 leading-none mt-0.5 font-medium">Publishing enables live triggers and permanent run history.</p>
                        </div>
                    </div>
                    <Button
                        size="sm"
                        className="bg-amber-600 hover:bg-amber-700 font-bold h-8 text-[11px] gap-2 rounded-lg text-white"
                        onClick={handlePublish}
                    >
                        <Rocket size={14} />
                        Publish agent
                    </Button>
                </div>
            )}

            {/* Run Input Area */}
            <div className="p-6 bg-[#0f0f1a] shrink-0 border-t border-[#2a2a4a]/30">
                <div className="max-w-4xl mx-auto relative group">
                    <div className="absolute inset-0 bg-indigo-600/10 rounded-2xl blur-xl group-focus-within:bg-indigo-600/20 transition-all opacity-0 group-focus-within:opacity-100 pointer-events-none" />
                    <div className="relative bg-[#1a1a2e] border border-[#2a2a4a] rounded-2xl p-4 shadow-2xl group-focus-within:border-indigo-500/40 transition-all">
                        <textarea
                            placeholder="Talk to your agent..."
                            className="w-full bg-transparent border-none p-0 text-sm focus:ring-0 min-h-[60px] max-h-40 resize-none placeholder:text-gray-700 font-medium leading-relaxed"
                            rows={1}
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault()
                                    handleSend()
                                }
                            }}
                        />
                        <div className="flex items-center justify-between mt-4">
                            <div className="flex items-center gap-4">
                                <button className="text-gray-500 hover:text-white p-1 hover:bg-white/5 rounded-md transition-all">
                                    <Terminal size={18} />
                                </button>
                                <button className="text-gray-500 hover:text-white p-1 hover:bg-white/5 rounded-md transition-all">
                                    <MonitorPlay size={18} />
                                </button>
                                <span className="text-[9px] text-gray-700 font-bold uppercase tracking-widest ml-2">Press Enter to send</span>
                            </div>
                            <Button
                                size="icon"
                                className="w-10 h-10 bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-lg shadow-indigo-600/20 disabled:scale-95 transition-all"
                                onClick={handleSend}
                                disabled={!input.trim() || isTyping}
                            >
                                {isTyping ? <Loader2 className="w-5 h-5 animate-spin" /> : <ArrowDown className="w-5 h-5 -rotate-90" />}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
