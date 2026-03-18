'use client'

import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Star, Bot } from 'lucide-react'

export function Hero() {
    const avatars = [1, 2, 3, 4, 5]

    return (
        <section className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden bg-gradient-to-br from-[#0f0f1a] via-[#1a1a2e] to-[#0f0f1a]">
            {/* Background glow effects */}
            <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-violet-600/5 rounded-full blur-[120px] pointer-events-none" />

            {/* Grid pattern overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
            <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
                    {/* Left Side: Content */}
                    <div className="lg:w-[60%] text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-8"
                        >
                            AI Agent Platform
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]"
                        >
                            Build AI Agents <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400">
                                that actually work
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed"
                        >
                            Create, connect, and orchestrate intelligent agents in minutes.
                            No infrastructure. No complexity. Just results.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12"
                        >
                            <Link href="/signup">
                                <Button size="lg" className="h-14 px-8 text-lg bg-indigo-600 hover:bg-indigo-700 text-white shadow-xl shadow-indigo-600/20">
                                    Start building free
                                </Button>
                            </Link>
                            <Link href="#how-it-works">
                                <Button variant="ghost" size="lg" className="h-14 px-8 text-lg text-gray-300 hover:text-white hover:bg-white/5 border border-white/10">
                                    See how it works
                                </Button>
                            </Link>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="flex flex-col sm:flex-row items-center gap-4 text-sm text-gray-500 justify-center lg:justify-start"
                        >
                            <div className="flex -space-x-2">
                                {avatars.map((i) => (
                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-[#1a1a2e] bg-indigo-900/40" />
                                ))}
                            </div>
                            <div className="flex flex-col items-center sm:items-start">
                                <div className="flex text-amber-500 mb-0.5">
                                    {[1, 2, 3, 4, 5].map((s) => (
                                        <Star key={s} size={14} fill="currentColor" />
                                    ))}
                                </div>
                                <p>Trusted by <span className="text-gray-300 font-medium">500+ teams</span></p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Side: Animated Illustration */}
                    <div className="lg:w-[45%] relative w-full aspect-square max-w-[500px]">
                        <div className="absolute inset-0 flex items-center justify-center">
                            {/* SVG for connecting lines */}
                            <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                                <defs>
                                    <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#818cf8" stopOpacity="0.2" />
                                        <stop offset="50%" stopColor="#818cf8" stopOpacity="0.8" />
                                        <stop offset="100%" stopColor="#818cf8" stopOpacity="0.2" />
                                    </linearGradient>
                                    {/* Pulse circle for the line */}
                                    <filter id="glow">
                                        <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                                        <feMerge>
                                            <feMergeNode in="coloredBlur" />
                                            <feMergeNode in="SourceGraphic" />
                                        </feMerge>
                                    </filter>
                                </defs>

                                {/* Connecting lines with animations */}
                                {[
                                    { x: 80, y: 80 }, { x: 320, y: 80 },
                                    { x: 80, y: 320 }, { x: 320, y: 320 }
                                ].map((node, i) => (
                                    <React.Fragment key={i}>
                                        <motion.line
                                            x1="200" y1="200"
                                            x2={node.x} y2={node.y}
                                            stroke="#818cf8"
                                            strokeWidth="2"
                                            strokeOpacity="0.15"
                                            strokeDasharray="4 4"
                                            initial={{ pathLength: 0 }}
                                            animate={{ pathLength: 1 }}
                                            transition={{ duration: 1.5, delay: 0.5 }}
                                        />
                                        {/* Traveling light pulse along the line */}
                                        <motion.circle
                                            r="3"
                                            fill="#818cf8"
                                            filter="url(#glow)"
                                            animate={{
                                                cx: [200, node.x],
                                                cy: [200, node.y],
                                                opacity: [0, 1, 0]
                                            }}
                                            transition={{
                                                duration: 2 + i * 0.5,
                                                repeat: Infinity,
                                                ease: "linear"
                                            }}
                                        />
                                    </React.Fragment>
                                ))}
                            </svg>

                            {/* Central Hub Node */}
                            <motion.div
                                animate={{
                                    scale: [1, 1.05, 1],
                                    boxShadow: [
                                        '0 0 20px rgba(99,102,241,0.2)',
                                        '0 0 40px rgba(99,102,241,0.4)',
                                        '0 0 20px rgba(99,102,241,0.2)'
                                    ]
                                }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                className="w-28 h-28 rounded-3xl bg-indigo-600/20 border border-indigo-400/40 flex items-center justify-center z-10 backdrop-blur-md relative"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center border border-white/20 shadow-inner">
                                    <Bot size={28} className="text-white" />
                                </div>
                                {/* Inner spinning ring */}
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 rounded-3xl border border-dashed border-indigo-500/30 -m-1"
                                />
                            </motion.div>

                            {/* Surrounding Nodes */}
                            {[
                                { top: '80px', left: '80px', icon: '⚡' },
                                { top: '80px', right: '80px', icon: '🛠️' },
                                { bottom: '80px', left: '80px', icon: '🧠' },
                                { bottom: '80px', right: '80px', icon: '📊' },
                            ].map((node, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.8 + i * 0.1, type: "spring" }}
                                    style={{
                                        position: 'absolute',
                                        top: node.top || 'auto',
                                        bottom: node.bottom || 'auto',
                                        left: node.left || 'auto',
                                        right: node.right || 'auto',
                                        transform: 'translate(-50%, -50%)'
                                    }}
                                    className="w-16 h-16 rounded-2xl border border-white/10 bg-[#12121f]/80 backdrop-blur-md flex items-center justify-center text-xl shadow-lg hover:border-indigo-500/50 transition-colors group cursor-default"
                                >
                                    <span className="group-hover:scale-110 transition-transform">{node.icon}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>

    )
}
