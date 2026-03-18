'use client'

import Link from 'next/link'
import { Github, Twitter, Linkedin, GithubIcon } from 'lucide-react'

export function Footer() {
    const columns = [
        {
            title: 'Product',
            links: [
                { name: 'Features', href: '#features' },
                { name: 'Pricing', href: '#pricing' },
                { name: 'Docs', href: '/docs' },
                { name: 'Changelog', href: '/changelog' },
            ]
        },
        {
            title: 'Developers',
            links: [
                { name: 'API Docs', href: '/api-docs' },
                { name: 'GitHub', href: 'https://github.com/agentos' },
                { name: 'Status', href: '/status' },
            ]
        },
        {
            title: 'Company',
            links: [
                { name: 'About', href: '/about' },
                { name: 'Blog', href: '/blog' },
                { name: 'Careers', href: '/careers' },
            ]
        },
        {
            title: 'Legal',
            links: [
                { name: 'Privacy', href: '/privacy' },
                { name: 'Terms', href: '/terms' },
            ]
        }
    ]

    return (
        <footer className="bg-[#0f0f1a] border-t border-[#2a2a4a] pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
                    <div className="col-span-2 lg:col-span-1">
                        <Link href="/" className="inline-block mb-6">
                            <span className="text-2xl font-bold tracking-tight">
                                Agent<span className="text-indigo-400">OS</span>
                            </span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            The complete platform for building and orchestrating AI agents without fighting infrastructure.
                        </p>
                    </div>

                    {columns.map((col) => (
                        <div key={col.title}>
                            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-6">{col.title}</h4>
                            <ul className="space-y-4">
                                {col.links.map((link) => (
                                    <li key={link.name}>
                                        <Link href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="border-t border-[#2a2a4a] pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-gray-500 text-xs">
                        © {new Date().getFullYear()} AgentOS Inc. All rights reserved.
                    </div>
                    <div className="flex items-center gap-6">
                        <Link href="https://github.com/agentos" className="text-gray-500 hover:text-white transition-colors">
                            <GithubIcon className="w-5 h-5" />
                        </Link>
                        <Link href="https://x.com/agentos" className="text-gray-500 hover:text-white transition-colors">
                            <Twitter className="w-5 h-5" />
                        </Link>
                        <Link href="https://linkedin.com/company/agentos" className="text-gray-500 hover:text-white transition-colors">
                            <Linkedin className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
