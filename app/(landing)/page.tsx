'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
    Zap, Bot, Shield, Clock, Brain, Code2,
    ArrowRight, Play, CheckCircle2, Sparkles, ChevronRight
} from 'lucide-react'

export default function LandingPage() {
    const features = [
        { icon: Sparkles, title: 'AI-Generated Configs', desc: 'Describe your agent in plain English. Gemini generates the full system prompt, tools, and triggers.' },
        { icon: Shield, title: 'Self-Healing Vault', desc: 'Agents detect missing credentials at runtime and request them — encrypted with AES-256.' },
        { icon: Code2, title: 'Visual IDE', desc: '6-panel builder: prompt editor, tool library, knowledge base, triggers, memory, and live tester.' },
        { icon: Clock, title: 'Scheduled Execution', desc: 'BullMQ-powered job scheduler — from every 10 seconds to daily, with automatic retries.' },
        { icon: Brain, title: 'Vector Memory', desc: 'pgvector semantic search over conversation history for long-term agent recall.' },
        { icon: Zap, title: '3 Tool Modes', desc: 'Platform built-ins, custom HTTP APIs, or sandboxed V8 JavaScript — mix and match.' },
    ]

    const steps = [
        { n: '01', title: 'Describe', desc: 'Tell Orcha what you want your agent to do' },
        { n: '02', title: 'Generate', desc: 'Gemini creates the full agent configuration' },
        { n: '03', title: 'Fine-tune', desc: 'Adjust prompt, tools, and memory in the IDE' },
        { n: '04', title: 'Deploy', desc: 'Publish and set up automated triggers' },
        { n: '05', title: 'Autopilot', desc: 'Your agent runs autonomously, 24/7' },
    ]

    return (
        <div className="min-h-screen bg-bg-primary text-text-primary overflow-hidden">
            {/* Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border-primary bg-bg-primary/80 backdrop-blur-xl">
                <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-accent-indigo flex items-center justify-center shadow-lg shadow-accent-indigo/25">
                            <Zap size={16} className="text-white" />
                        </div>
                        <span className="font-display font-bold text-lg tracking-tight">Orcha</span>
                    </div>
                    <div className="hidden md:flex items-center gap-8 text-sm text-text-muted">
                        <a href="#features" className="hover:text-text-primary transition-colors">Features</a>
                        <a href="#how-it-works" className="hover:text-text-primary transition-colors">How it Works</a>
                        <a href="#pricing" className="hover:text-text-primary transition-colors">Pricing</a>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link href="/login" className="text-sm text-text-muted hover:text-text-primary transition-colors font-medium">
                            Sign in
                        </Link>
                        <Link
                            href="/signup"
                            className="bg-accent-indigo hover:bg-accent-indigo/90 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-all shadow-lg shadow-accent-indigo/20 active:scale-95"
                        >
                            Get Started
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="relative pt-32 pb-24 px-6 gradient-mesh">
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-indigo/20 bg-accent-indigo/5 text-sm text-accent-indigo font-medium mb-8">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald status-pulse" />
                            Now in beta · Trusted by 500+ builders
                        </div>

                        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight leading-[1.1] mb-6">
                            Build AI Agents That{' '}
                            <span className="gradient-text">Work While You Sleep</span>
                        </h1>

                        <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto leading-relaxed mb-10">
                            Describe your agent in plain English. Orcha generates the config, runs it on a scheduler,
                            and self-heals when credentials break.
                        </p>

                        <div className="flex items-center justify-center gap-4">
                            <Link
                                href="/signup"
                                className="inline-flex items-center gap-2 bg-accent-indigo hover:bg-accent-indigo/90 text-white text-sm font-semibold px-6 py-3 rounded-lg transition-all shadow-xl shadow-accent-indigo/25 active:scale-95"
                            >
                                Start Building Free
                                <ArrowRight size={16} />
                            </Link>
                            <button className="inline-flex items-center gap-2 border border-border-primary bg-white/[0.03] hover:bg-white/[0.06] text-text-primary text-sm font-medium px-6 py-3 rounded-lg transition-all">
                                <Play size={16} className="text-accent-indigo" />
                                Watch Demo
                            </button>
                        </div>
                    </motion.div>

                    {/* Hero visual */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mt-16 relative"
                    >
                        <div className="surface-card p-1 shadow-2xl shadow-accent-indigo/10 mx-auto max-w-3xl">
                            <div className="bg-bg-elevated rounded-lg p-6 min-h-[280px] flex items-center justify-center relative overflow-hidden">
                                {/* Simulated IDE preview */}
                                <div className="absolute inset-0 opacity-30">
                                    <div className="flex h-full">
                                        <div className="w-[180px] border-r border-border-primary bg-bg-sidebar p-3 space-y-1.5">
                                            {['Prompt', 'Tools', 'Knowledge', 'Triggers', 'Memory', 'Run'].map((t, i) => (
                                                <div key={t} className={`px-2.5 py-1.5 rounded-md text-[10px] ${i === 0 ? 'bg-accent-indigo/15 text-accent-indigo' : 'text-text-disabled'}`}>{t}</div>
                                            ))}
                                        </div>
                                        <div className="flex-1 p-4">
                                            <div className="space-y-2">
                                                {[...Array(8)].map((_, i) => (
                                                    <div key={i} className="h-3 rounded bg-white/[0.03]" style={{ width: `${60 + Math.random() * 30}%` }} />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Floating status card */}
                                <div className="relative z-10 glass p-5 rounded-xl max-w-xs">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-10 h-10 rounded-xl bg-accent-emerald/15 flex items-center justify-center">
                                            <Bot size={20} className="text-accent-emerald" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-text-primary">Crypto Tracker</h4>
                                            <div className="flex items-center gap-1.5 mt-0.5">
                                                <span className="w-2 h-2 rounded-full bg-accent-emerald status-pulse" />
                                                <span className="text-[10px] text-accent-emerald font-semibold">Running</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-1.5 text-[11px] text-text-muted">
                                        <div className="flex justify-between"><span>Last run</span><span className="text-text-primary font-mono">2m ago</span></div>
                                        <div className="flex justify-between"><span>Success rate</span><span className="text-accent-emerald font-mono">99.2%</span></div>
                                        <div className="flex justify-between"><span>Schedule</span><span className="text-text-primary font-mono">Every 15m</span></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features */}
            <section id="features" className="py-24 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-4">
                            Everything you need to <span className="gradient-text">orchestrate AI</span>
                        </h2>
                        <p className="text-text-muted text-lg max-w-xl mx-auto">
                            From prompt engineering to scheduled execution — one platform.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {features.map((f, i) => (
                            <motion.div
                                key={f.title}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                            >
                                <div className="surface-card-hover p-6 h-full">
                                    <div className="w-10 h-10 rounded-xl bg-accent-indigo/10 border border-accent-indigo/15 flex items-center justify-center mb-4">
                                        <f.icon size={20} className="text-accent-indigo" />
                                    </div>
                                    <h3 className="text-base font-semibold text-text-primary mb-2">{f.title}</h3>
                                    <p className="text-sm text-text-muted leading-relaxed">{f.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How it Works */}
            <section id="how-it-works" className="py-24 px-6 border-t border-border-primary">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-4">
                            From idea to <span className="gradient-text">autopilot</span> in minutes
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        {steps.map((s, i) => (
                            <motion.div
                                key={s.n}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center"
                            >
                                <div className="text-3xl font-mono font-bold text-accent-indigo/30 mb-2">{s.n}</div>
                                <h4 className="text-sm font-semibold text-text-primary mb-1">{s.title}</h4>
                                <p className="text-[11px] text-text-muted leading-relaxed">{s.desc}</p>
                                {i < 4 && <ChevronRight size={14} className="text-text-disabled mx-auto mt-3 hidden md:block" />}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 px-6 border-t border-border-primary gradient-mesh relative">
                <div className="max-w-2xl mx-auto text-center relative z-10">
                    <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-4">
                        Ready to build your first agent?
                    </h2>
                    <p className="text-text-muted text-lg mb-8">Free to start. No credit card required.</p>
                    <Link
                        href="/signup"
                        className="inline-flex items-center gap-2 bg-accent-indigo hover:bg-accent-indigo/90 text-white text-sm font-semibold px-8 py-3.5 rounded-lg transition-all shadow-xl shadow-accent-indigo/25 active:scale-95"
                    >
                        Start Building Free
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-border-primary py-12 px-6">
                <div className="max-w-6xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-md bg-accent-indigo flex items-center justify-center">
                            <Zap size={12} className="text-white" />
                        </div>
                        <span className="font-display font-semibold text-sm">Orcha</span>
                    </div>
                    <p className="text-xs text-text-disabled">
                        Built with ❤️ and LangGraph · © 2026 Orcha
                    </p>
                    <div className="flex items-center gap-6 text-xs text-text-muted">
                        <a href="#" className="hover:text-text-primary transition-colors">Docs</a>
                        <a href="#" className="hover:text-text-primary transition-colors">GitHub</a>
                        <a href="#" className="hover:text-text-primary transition-colors">Twitter</a>
                    </div>
                </div>
            </footer>
        </div>
    )
}
