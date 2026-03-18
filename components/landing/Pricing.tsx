'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'

const tiers = [
    {
        name: 'Free',
        price: '$0',
        description: 'Perfect for exploring AI agents.',
        features: [
            '3 active agents',
            '200 runs / month',
            'Platform tools only',
            'Community support',
        ],
        cta: 'Start free',
        href: '/signup',
        highlighted: false,
    },
    {
        name: 'Pro',
        price: '$29',
        description: 'For power users and small teams.',
        popular: true,
        features: [
            'Unlimited agents',
            '10,000 runs / month',
            'HTTP + sandbox tools',
            'Scheduled agents',
            'Priority support',
        ],
        cta: 'Get started',
        href: '/signup',
        highlighted: true,
    },
    {
        name: 'Enterprise',
        price: 'Custom',
        description: 'Scalable solution for businesses.',
        features: [
            'Everything in Pro',
            'Multi-agent pipelines',
            'SSO + audit logs',
            'Dedicated infra',
            'SLA guarantee',
        ],
        cta: 'Contact us',
        href: 'mailto:sales@agentos.ai',
        highlighted: false,
    },
]

export function Pricing() {
    return (
        <section id="pricing" className="py-24 bg-[#0f0f1a]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Transparent Pricing</h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">Choose the plan that fits your execution needs.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {tiers.map((tier, index) => (
                        <motion.div
                            key={tier.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative bg-[#1a1a2e] border ${tier.highlighted ? 'border-indigo-500 shadow-2xl shadow-indigo-600/10' : 'border-[#2a2a4a]'
                                } rounded-2xl p-8 flex flex-col h-full overflow-hidden`}
                        >
                            {tier.popular && (
                                <div className="absolute top-0 right-0 py-1.5 px-4 bg-indigo-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-bl-xl">
                                    Most popular
                                </div>
                            )}

                            <div className="mb-8">
                                <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                                <div className="flex items-baseline gap-1 mb-2">
                                    <span className="text-4xl font-bold">{tier.price}</span>
                                    {tier.price !== 'Custom' && <span className="text-gray-400 text-sm">/ month</span>}
                                </div>
                                <p className="text-gray-400 text-sm">{tier.description}</p>
                            </div>

                            <div className="space-y-4 mb-10 flex-1">
                                {tier.features.map((feature) => (
                                    <div key={feature} className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-indigo-400 shrink-0" />
                                        <span className="text-gray-300 text-sm">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <Button
                                className={`w-full py-6 font-bold ${tier.highlighted ? 'bg-indigo-600 hover:bg-indigo-700 text-white' : 'bg-transparent border border-[#2a2a4a] hover:bg-white/5 text-white'
                                    }`}
                            >
                                {tier.cta}
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
