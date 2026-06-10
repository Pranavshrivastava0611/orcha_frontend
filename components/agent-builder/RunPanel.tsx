'use client'

import React, { useState, useRef, useEffect } from 'react'
import {
    Send, Bot, User, Loader2, ShieldCheck, Copy, RefreshCcw,
    Terminal, Play, PlayCircle, AlertTriangle, Rocket, CheckCircle2,
    ChevronRight, ArrowUp, Key
} from 'lucide-react'
import { Agent } from '@/types'
import { useRunAgent, usePublishAgent } from '@/hooks/useAgents'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

interface Message {
    id: string
    role: 'user' | 'agent' | 'system' | 'tool'
    content: string
    timestamp: string
    toolName?: string
    status?: 'success' | 'failed' | 'running'
    isCredentialRequest?: boolean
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
            scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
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

            if (response.toolCalls) {
                response.toolCalls.forEach((t: any) => {
                    setMessages(prev => [...prev, {
                        id: `tool-${Date.now()}-${Math.random()}`,
                        role: 'tool',
                        toolName: t.name,
                        content: JSON.stringify(t.args || {}, null, 2),
                        status: 'success',
                        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    }])
                })
            }

            // Check if response contains credential request
            const isCredReq = response.content?.includes('credential') || response.content?.includes('API key') || response.content?.includes('token')

            const agentMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'agent',
                content: response.content || response.message || 'No response generated.',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                isCredentialRequest: isCredReq
            }
            setMessages(prev => [...prev, agentMessage])
        } catch (e: any) {
            toast.error(e.message || 'Run failed')
            setMessages(prev => [...prev, {
                id: `err-${Date.now()}`,
                role: 'system',
                content: e.message || 'Execution error. Check logs for details.',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }])
        } finally {
            setIsTyping(false)
        }
    }

    const handlePublish = async () => {
        try {
            await publishAgent.mutateAsync()
            toast.success('Agent published!')
        } catch {
            toast.error('Failed to publish')
        }
    }

    return (
        <div className="flex-1 flex overflow-hidden">
            {/* Chat area */}
            <div className="flex-1 flex flex-col bg-bg-primary">
                {/* Header */}
                <header className="h-12 border-b border-border-primary bg-bg-sidebar flex items-center justify-between px-5 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-accent-indigo/10 border border-accent-indigo/15 flex items-center justify-center">
                            <Bot size={14} className="text-accent-indigo" />
                        </div>
                        <span className="text-sm font-semibold text-text-primary">{agent.name}</span>
                        <span className="label-xs text-text-disabled">Simulator</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <button
                            onClick={() => setMessages([])}
                            className="p-2 rounded-md text-text-disabled hover:text-text-muted hover:bg-white/[0.03] transition-colors"
                        >
                            <RefreshCcw size={14} />
                        </button>
                    </div>
                </header>

                {/* Messages */}
                <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
                    {messages.length === 0 && (
                        <div className="h-full flex flex-col items-center justify-center text-center p-8">
                            <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-dashed border-border-primary flex items-center justify-center text-text-disabled mb-4">
                                <PlayCircle size={32} strokeWidth={1} />
                            </div>
                            <h4 className="text-base font-display font-bold text-text-primary mb-1.5">Ready to run</h4>
                            <p className="text-sm text-text-muted max-w-xs leading-relaxed">
                                Type a message to start a simulated execution.
                            </p>
                        </div>
                    )}

                    <AnimatePresence>
                        {messages.map((m) => (
                            <motion.div
                                key={m.id}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.2 }}
                                className={cn(
                                    "flex flex-col",
                                    m.role === 'user' ? 'items-end' :
                                    m.role === 'tool' || m.role === 'system' ? 'items-center' : 'items-start'
                                )}
                            >
                                {m.role === 'tool' ? (
                                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-indigo/15 bg-accent-indigo/5 text-[11px] font-semibold text-accent-indigo my-1">
                                        <ShieldCheck size={12} />
                                        <span>Called {m.toolName}</span>
                                        <ChevronRight size={10} className="opacity-50" />
                                    </div>
                                ) : m.role === 'system' ? (
                                    <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-red/10 border border-accent-red/15 text-[11px] text-accent-red my-2 font-semibold">
                                        <AlertTriangle size={14} />
                                        {m.content}
                                    </div>
                                ) : m.isCredentialRequest ? (
                                    <div className="max-w-[80%] p-4 rounded-xl border-2 border-accent-amber/30 bg-accent-amber/5 space-y-3">
                                        <div className="flex items-center gap-2 text-accent-amber text-xs font-semibold">
                                            <Key size={14} />
                                            Credential Requested
                                        </div>
                                        <p className="text-sm text-text-primary leading-relaxed">{m.content}</p>
                                        <input
                                            type="password"
                                            placeholder="Enter credential value..."
                                            className="w-full h-9 px-3 rounded-lg bg-bg-elevated border border-accent-amber/20 text-sm text-text-primary placeholder:text-text-disabled focus:outline-none focus:border-accent-amber/40 transition-colors"
                                        />
                                    </div>
                                ) : (
                                    <div className="max-w-[80%] group">
                                        <div className="flex items-center gap-2 mb-1 px-1">
                                            <span className="label-xs">
                                                {m.role === 'user' ? 'You' : agent.name}
                                            </span>
                                            <span className="text-[10px] text-text-disabled font-mono">{m.timestamp}</span>
                                        </div>
                                        <div className={cn(
                                            "p-4 rounded-xl text-sm leading-relaxed",
                                            m.role === 'user'
                                                ? 'bg-accent-indigo text-white rounded-tr-sm'
                                                : 'bg-bg-surface border border-border-primary text-text-primary rounded-tl-sm'
                                        )}>
                                            {m.content}
                                        </div>
                                        <div className={cn(
                                            "flex items-center gap-3 mt-1 px-1 opacity-0 group-hover:opacity-100 transition-all",
                                            m.role === 'user' ? 'justify-end' : ''
                                        )}>
                                            <button
                                                onClick={() => { navigator.clipboard.writeText(m.content); toast.success('Copied!') }}
                                                className="text-[10px] text-text-disabled hover:text-text-muted flex items-center gap-1 transition-colors"
                                            >
                                                <Copy size={10} />
                                                Copy
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {isTyping && (
                        <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-start">
                            <span className="label-xs mb-1 px-1">{agent.name}</span>
                            <div className="bg-bg-surface border border-border-primary rounded-xl rounded-tl-sm px-4 py-3 flex gap-1.5 items-center">
                                <div className="w-1.5 h-1.5 bg-accent-indigo rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                <div className="w-1.5 h-1.5 bg-accent-indigo rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                <div className="w-1.5 h-1.5 bg-accent-indigo rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                            </div>
                        </motion.div>
                    )}
                </div>

                {/* Draft banner */}
                {agent.status === 'draft' && (
                    <div className="bg-accent-amber/5 border-y border-accent-amber/15 px-5 py-2.5 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                            <AlertTriangle size={14} className="text-accent-amber" />
                            <div>
                                <p className="text-[11px] font-semibold text-accent-amber">Not published</p>
                                <p className="text-[10px] text-accent-amber/60">Deploy to enable live triggers and history.</p>
                            </div>
                        </div>
                        <button
                            onClick={handlePublish}
                            className="text-[11px] px-3 py-1.5 rounded-lg bg-accent-amber text-black font-semibold hover:bg-accent-amber/90 transition-all active:scale-95"
                        >
                            <Rocket size={12} className="inline mr-1" />
                            Deploy
                        </button>
                    </div>
                )}

                {/* Input */}
                <div className="p-4 border-t border-border-primary bg-bg-sidebar shrink-0">
                    <div className="relative max-w-4xl mx-auto">
                        <div className="bg-bg-elevated border border-border-primary rounded-xl p-3 focus-within:border-accent-indigo/30 transition-all">
                            <textarea
                                placeholder="Talk to your agent..."
                                className="w-full bg-transparent border-none p-0 text-sm focus:ring-0 focus:outline-none min-h-[44px] max-h-32 resize-none placeholder:text-text-disabled leading-relaxed"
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
                            <div className="flex items-center justify-between mt-2">
                                <span className="text-[9px] text-text-disabled font-medium">Enter to send · Shift+Enter for newline</span>
                                <button
                                    onClick={handleSend}
                                    disabled={!input.trim() || isTyping}
                                    className="w-9 h-9 bg-accent-indigo hover:bg-accent-indigo/90 rounded-lg flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-md shadow-accent-indigo/20 active:scale-95"
                                >
                                    {isTyping ? (
                                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                                    ) : (
                                        <ArrowUp className="w-4 h-4 text-white" />
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right panel: Agent Reasoning */}
            <aside className="w-[280px] border-l border-border-primary bg-bg-sidebar overflow-y-auto custom-scrollbar hidden xl:block">
                <div className="p-5 space-y-6">
                    <section>
                        <h4 className="label-xs text-text-disabled mb-4">Agent State</h4>
                        <div className="space-y-2">
                            {['Thinking', 'Tool Call', 'Responding'].map((step, i) => (
                                <div key={step} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/[0.02]">
                                    <div className={cn(
                                        "w-2 h-2 rounded-full",
                                        isTyping && i === 0 ? "bg-accent-indigo status-pulse" :
                                        !isTyping && messages.length > 0 ? "bg-accent-emerald" : "bg-text-disabled"
                                    )} />
                                    <span className="text-xs text-text-muted">{step}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h4 className="label-xs text-text-disabled mb-3">Run History</h4>
                        {messages.filter(m => m.role === 'agent').length > 0 ? (
                            <div className="space-y-1.5">
                                {messages.filter(m => m.role === 'agent').map((m, i) => (
                                    <div key={m.id} className="p-2.5 rounded-lg bg-white/[0.02] flex items-center justify-between">
                                        <span className="text-[11px] text-text-muted">Run #{i + 1}</span>
                                        <span className="text-[10px] text-text-disabled font-mono">{m.timestamp}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-[11px] text-text-disabled text-center py-4">No runs yet</p>
                        )}
                    </section>
                </div>
            </aside>
        </div>
    )
}
