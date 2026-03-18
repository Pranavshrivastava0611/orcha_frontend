'use client'

import { motion } from 'framer-motion'
import { Wand2, Layout, Cpu, GitBranch, Activity, Shield } from 'lucide-react'

const features = [
    {
        title: 'Prompt to Agent',
        description: 'Describe your agent in plain English. AI generates the full configuration instantly.',
        icon: Wand2,
    },
    {
        title: 'Visual Builder',
        description: 'Drag and drop tools, set triggers, and configure memory — all in a visual canvas.',
        icon: Layout,
    },
    {
        title: 'Multi-Model Support',
        description: 'Use Claude, Llama via Groq, or Mixtral. Switch models per agent with one click.',
        icon: Cpu,
    },
    {
        title: 'Agent Orchestration',
        description: 'Chain agents together. Supervisor assigns tasks to workers. Pipelines run automatically.',
        icon: GitBranch,
    },
    {
        title: 'Real-time Monitoring',
        description: 'Step-by-step trace of every agent run. See exactly what happened and why.',
        icon: Activity,
    },
    {
        title: 'Secure Tool Execution',
        description: 'HTTP tools, sandboxed code, and encrypted credential vault. Safe by default.',
        icon: Shield,
    },
]

export function Features() {
    return (
        <section id="features" className="py-24 bg-[#0f0f1a] relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-4"
                    >
                        Everything you need to build powerful agents
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 text-lg max-w-2xl mx-auto"
                    >
                        Build, deploy and scale AI agents with a complete set of enterprise-grade tools.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.02, borderColor: 'rgba(99, 102, 241, 0.5)' }}
                            className="bg-[#1a1a2e] border border-[#2a2a4a] rounded-xl p-8 transition-all hover:bg-[#1f1f3a]"
                        >
                            <div className="w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-6 border border-indigo-500/20">
                                <feature.icon className="w-6 h-6 text-indigo-400" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
