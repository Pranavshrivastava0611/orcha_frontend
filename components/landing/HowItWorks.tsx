'use client'

import { motion } from 'framer-motion'

const steps = [
    {
        number: '01',
        title: 'Describe your agent',
        description: 'Tell AgentOS what you want your agent to do. Our AI generates the full config — system prompt, tools, memory settings — automatically.',
        mockup: (
            <div className="w-full h-full bg-[#1a1a2e] border border-[#2a2a4a] rounded-lg p-4 font-mono text-xs text-gray-400 overflow-hidden">
                <div className="flex items-center gap-1.5 mb-3 border-b border-[#2a2a4a] pb-2">
                    <div className="w-2 h-2 rounded-full bg-red-500/50" />
                    <div className="w-2 h-2 rounded-full bg-amber-500/50" />
                    <div className="w-2 h-2 rounded-full bg-emerald-500/50" />
                </div>
                <div className="space-y-1.5">
                    <p className="text-gray-500">$ create agent news-researcher</p>
                    <p className="text-indigo-400">? What should the agent do?</p>
                    <p className="text-white">"Search the web for AI news every morning and send me a Telegram summary"</p>
                    <p className="animate-pulse">_</p>
                    <div className="pt-2 text-emerald-400/80">√ System prompt generated</div>
                    <div className="text-emerald-400/80">√ Attached 2 tools: Search, Telegram</div>
                </div>
            </div>
        )
    },
    {
        number: '02',
        title: 'Add tools and triggers',
        description: 'Connect to any API with an HTTP tool. Add web search, email, Telegram. Schedule it to run automatically or trigger on events.',
        mockup: (
            <div className="w-full h-full bg-[#1a1a2e] border border-[#2a2a4a] rounded-lg p-4 grid grid-cols-2 gap-2">
                <div className="col-span-2 border-b border-[#2a2a4a] pb-2 mb-2 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">Config</span>
                    <div className="w-3 h-3 bg-indigo-500 rounded-sm" />
                </div>
                <div className="bg-[#0f0f1a] border border-indigo-500/20 rounded p-2 flex flex-col items-center justify-center text-center">
                    <div className="w-6 h-6 rounded-md bg-indigo-500/10 mb-1 border border-indigo-500/20" />
                    <span className="text-[8px] text-white">Search</span>
                </div>
                <div className="bg-[#0f0f1a] border border-violet-500/20 rounded p-2 flex flex-col items-center justify-center text-center">
                    <div className="w-6 h-6 rounded-md bg-violet-500/10 mb-1 border border-violet-500/20" />
                    <span className="text-[8px] text-white">Telegram</span>
                </div>
                <div className="bg-[#0f0f1a] border border-[#2a2a4a] rounded p-2 flex flex-col items-center justify-center text-center opacity-40">
                    <div className="w-6 h-6 rounded-md bg-gray-500/10 mb-1 border border-gray-500/20" />
                    <span className="text-[8px] text-white">Email</span>
                </div>
                <div className="bg-indigo-600/10 border border-indigo-500/30 rounded p-2 flex items-center justify-center text-center">
                    <span className="text-[8px] text-indigo-400 font-bold">+ Tool</span>
                </div>
            </div>
        )
    },
    {
        number: '03',
        title: 'Publish and monitor',
        description: 'Hit publish. Your agent gets a live API endpoint instantly. Watch every run in real time with step-by-step traces.',
        mockup: (
            <div className="w-full h-full bg-[#1a1a2e] border border-[#2a2a4a] rounded-lg p-4 overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                    <div className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-[8px] text-emerald-400 font-medium">LIVE</div>
                    <div className="text-[8px] text-gray-500 font-mono">2m ago</div>
                </div>
                <div className="space-y-3">
                    <div className="flex items-center gap-2">
                        <div className="w-1 h-8 bg-indigo-500 rounded-full" />
                        <div>
                            <div className="text-[10px] text-white font-medium">Run #1204</div>
                            <div className="text-[8px] text-gray-400 italic">"Find NVIDIA results"</div>
                        </div>
                    </div>
                    <div className="pl-3 space-y-1.5 text-[8px]">
                        <div className="flex items-center gap-1.5 text-gray-400">
                            <div className="w-1 h-1 rounded-full bg-indigo-400" />
                            <span>Started web_search</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-emerald-400">
                            <div className="w-1 h-1 rounded-full bg-emerald-400" />
                            <span>Completed: Found 5 results</span>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
]

export function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 bg-[#1a1a2e]/30 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">From idea to running agent in 3 steps</h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">Skip the backend infrastructure. Build logic, not boilerplate.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
                    {/* Connecting lines for desktop */}
                    <div className="hidden lg:block absolute top-[100px] left-[20%] right-[20%] h-px bg-gradient-to-r from-transparent via-[#2a2a4a] to-transparent z-0" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative z-10"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center mb-8 mx-auto lg:mx-0">
                                <span className="text-2xl font-bold text-indigo-400 font-mono">{step.number}</span>
                            </div>

                            <div className="h-48 w-full max-w-sm mb-8 mx-auto lg:mx-0">
                                {step.mockup}
                            </div>

                            <h3 className="text-xl font-bold mb-3 text-center lg:text-left">{step.title}</h3>
                            <p className="text-gray-400 leading-relaxed text-center lg:text-left">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
