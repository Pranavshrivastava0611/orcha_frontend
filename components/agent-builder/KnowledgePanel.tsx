'use client'

import React, { useState } from 'react'
import {
    BookOpen, UploadCloud, Globe, FileText, Database,
    FileSpreadsheet, Trash, Link2, RefreshCw
} from 'lucide-react'
import { toast } from 'sonner'
import { Agent } from '@/types'
import { cn } from '@/lib/utils'

export function KnowledgePanel({ agent }: { agent: Agent }) {
    const [files, setFiles] = useState([
        { id: '1', name: 'product_catalog_v2.csv', size: '1.2MB', chunks: 48, date: '2h ago', status: 'ready' as const },
        { id: '2', name: 'company_handbook.pdf', size: '450KB', chunks: 24, date: '5h ago', status: 'ready' as const },
    ])

    const handleDelete = (id: string) => {
        setFiles(prev => prev.filter(f => f.id !== id))
        toast.success('Source removed')
    }

    const handleUpload = () => {
        toast.info('File upload coming in Phase 2 — RAG pipeline integration required.')
    }

    const sources = [
        { name: 'Website URL', icon: Link2, desc: 'Fetch and index any URL', available: true },
        { name: 'Google Drive', icon: Database, desc: 'Connect your Drive', available: false },
        { name: 'Notion', icon: FileText, desc: 'Sync Notion pages', available: false },
    ]

    return (
        <div className="space-y-10">
            {/* Header */}
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent-emerald/10 border border-accent-emerald/15 flex items-center justify-center">
                    <BookOpen size={22} className="text-accent-emerald" />
                </div>
                <div>
                    <h3 className="text-lg font-display font-bold text-text-primary">Knowledge Base</h3>
                    <p className="text-sm text-text-muted">Import data to teach your agent domain-specific knowledge.</p>
                </div>
            </div>

            {/* Upload zone */}
            <div
                onClick={handleUpload}
                className="surface-card p-10 flex flex-col items-center text-center cursor-pointer hover:bg-bg-elevated transition-all group border-dashed border-2 border-border-primary hover:border-accent-indigo/30"
            >
                <div className="w-14 h-14 rounded-2xl bg-accent-indigo/10 flex items-center justify-center text-accent-indigo mb-4 group-hover:scale-110 transition-transform">
                    <UploadCloud size={28} />
                </div>
                <h4 className="text-sm font-semibold text-text-primary mb-1">Drop files here or click to upload</h4>
                <p className="text-[11px] text-text-muted mb-3">PDF, CSV, JSON, TXT, MD, XLSX — max 5 files per upload</p>
                <span className="text-[9px] px-2.5 py-1 rounded-full bg-white/5 text-text-disabled font-medium uppercase tracking-wider">
                    Semantic indexing powered by pgvector
                </span>
            </div>

            {/* External sources */}
            <section>
                <h4 className="label-xs text-text-disabled mb-4">Connect External Sources</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {sources.map(s => (
                        <button
                            key={s.name}
                            onClick={() => s.available ? toast.info('Opening connector...') : toast.info(`${s.name} integration coming soon`)}
                            className={cn(
                                "surface-card-hover p-4 text-left group",
                                !s.available && 'opacity-40 cursor-not-allowed'
                            )}
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-lg bg-accent-indigo/10 flex items-center justify-center text-accent-indigo">
                                    <s.icon size={16} />
                                </div>
                                <div>
                                    <h5 className="text-sm font-semibold text-text-primary">{s.name}</h5>
                                    <p className="text-[10px] text-text-muted">{s.desc}</p>
                                </div>
                            </div>
                            {!s.available && (
                                <span className="block mt-2 text-[8px] text-text-disabled uppercase font-semibold tracking-wider">Coming soon</span>
                            )}
                        </button>
                    ))}
                </div>
            </section>

            {/* Uploaded files */}
            <section>
                <h4 className="label-xs text-text-disabled mb-4">Indexed Sources ({files.length})</h4>
                {files.length > 0 ? (
                    <div className="space-y-2">
                        {files.map(file => (
                            <div key={file.id} className="surface-card p-4 flex items-center justify-between group hover:bg-bg-elevated transition-all">
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-lg bg-accent-indigo/10 border border-accent-indigo/15 flex items-center justify-center text-accent-indigo">
                                        {file.name.endsWith('.csv') ? <FileSpreadsheet size={16} /> : <BookOpen size={16} />}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h5 className="text-sm font-semibold text-text-primary">{file.name}</h5>
                                            <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-accent-emerald/10 text-accent-emerald font-semibold uppercase">Ready</span>
                                        </div>
                                        <p className="text-[10px] text-text-muted">{file.size} • {file.chunks} chunks • {file.date}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleDelete(file.id)}
                                    className="p-2 rounded-md text-text-disabled hover:text-accent-red hover:bg-accent-red/10 transition-all opacity-0 group-hover:opacity-100"
                                >
                                    <Trash size={14} />
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="surface-card p-12 flex flex-col items-center text-center">
                        <Database size={28} className="text-text-disabled mb-3" />
                        <h5 className="text-sm font-semibold text-text-primary mb-1">No sources indexed</h5>
                        <p className="text-xs text-text-muted">Upload files to build your agent&apos;s knowledge.</p>
                    </div>
                )}
            </section>

            {/* Semantic search preview */}
            <section className="surface-card p-6 space-y-3">
                <h4 className="text-sm font-semibold text-text-primary">Semantic Search Preview</h4>
                <p className="text-xs text-text-muted">Test queries against your indexed knowledge base.</p>
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Try a search query..."
                        className="flex-1 h-10 px-3.5 rounded-lg bg-bg-elevated border border-border-primary text-sm text-text-primary placeholder:text-text-disabled focus:outline-none focus:border-accent-indigo/40 transition-colors"
                    />
                    <button className="px-4 h-10 rounded-lg bg-accent-indigo/10 text-accent-indigo text-sm font-medium hover:bg-accent-indigo/20 transition-all">
                        Search
                    </button>
                </div>
            </section>
        </div>
    )
}
