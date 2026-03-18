'use client'

import React, { useState } from 'react'
import {
    Plus,
    Search,
    BookOpen,
    UploadCloud,
    Globe,
    FileText,
    Table,
    Database,
    SearchIcon,
    X,
    PlusCircle,
    FileCode,
    FileSpreadsheet,
    FileWarning,
    Loader2,
    MoreVertical,
    Trash2,
    Trash
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { Agent } from '@/types'

export function KnowledgePanel({ agent }: { agent: Agent }) {
    const [files, setFiles] = useState([
        { id: '1', name: 'product_catalog_v2.csv', size: '1.2MB', date: '2h ago', status: 'ready' },
        { id: '2', name: 'company_handbook.pdf', size: '450KB', date: '5h ago', status: 'ready' },
    ])

    const handleDelete = (id: string) => {
        setFiles(prev => prev.filter(f => f.id !== id))
        toast.success('Source removed')
    }

    const handleUpload = () => {
        toast.info('Uploading file...')
        setTimeout(() => {
            toast.error('Phase 2 RAG pipeline requires database setup. Stub added.')
        }, 1000)
    }

    const sources = [
        { name: 'Google Drive', icon: Database, bg: 'bg-[#ea4335]/10', color: 'text-[#ea4335]' },
        { name: 'Notion', icon: FileText, bg: 'bg-white/10', color: 'text-white' },
        { name: 'Import Website', icon: Globe, bg: 'bg-[#4285f4]/10', color: 'text-[#4285f4]' },
        { name: 'Blank Table', icon: Table, bg: 'bg-emerald-500/10', color: 'text-emerald-400', comingSoon: false },
        { name: 'Markdown/Text', icon: FileCode, bg: 'bg-violet-500/10', color: 'text-violet-400', comingSoon: false },
    ]

    return (
        <div className="space-y-12">
            <section>
                <div className="mb-8">
                    <h3 className="text-xl font-bold mb-2">Knowledge base</h3>
                    <p className="text-gray-400 text-sm">Import data to teach your agent about specific topics. We'll use this to answer complex queries.</p>
                </div>

                {/* Upload Zone */}
                <div
                    className="border-2 border-dashed border-[#2a2a4a] rounded-2xl p-12 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-white/5 transition-all group"
                    onClick={handleUpload}
                >
                    <div className="w-20 h-20 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                        <UploadCloud size={40} />
                    </div>
                    <h4 className="text-lg font-bold mb-2">Drag & drop or choose files to upload</h4>
                    <p className="text-gray-500 text-xs mb-4">Supported formats: .csv, .json, .pdf, .xlsx, .txt, .md, .docx</p>
                    <Badge className="bg-white/5 border border-white/10 text-gray-500 text-[10px] uppercase font-bold px-3 py-1">Max 5 files per upload</Badge>
                </div>
            </section>

            <section>
                <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Or connect external sources</h4>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                    {sources.map((s) => (
                        <button
                            key={s.name}
                            className={`p-4 bg-[#1a1a2e] border border-[#2a2a4a] rounded-xl flex flex-col items-start gap-3 hover:bg-[#1f1f3a] hover:border-indigo-500/30 transition-all group relative overflow-hidden`}
                            onClick={() => s.comingSoon !== false ? toast.info(`${s.name} integration coming soon in Phase 2`) : toast.info('Opening editor...')}
                        >
                            <div className={`p-2 rounded-lg ${s.bg} ${s.color}`}>
                                <s.icon size={20} />
                            </div>
                            <span className="text-sm font-bold text-gray-200">{s.name}</span>
                            {s.comingSoon !== false && (
                                <span className="absolute top-2 right-2 text-[8px] bg-white/5 text-indigo-400/60 uppercase font-bold py-0.5 px-1.5 rounded tracking-widest border border-indigo-500/20">Coming soon</span>
                            )}
                        </button>
                    ))}
                </div>
            </section>

            <section>
                <h4 className="text-sm font-bold border-b border-[#2a2a4a] pb-4 mb-6">Uploaded sources</h4>
                {files.length > 0 ? (
                    <div className="grid grid-cols-1 gap-3">
                        {files.map((file) => (
                            <div key={file.id} className="group p-4 bg-[#1a1a2e] border border-[#2a2a4a] rounded-xl flex items-center justify-between hover:bg-[#1f1f3a] transition-all">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                                        {file.name.endsWith('.csv') ? <FileSpreadsheet size={20} /> : <BookOpen size={20} />}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h5 className="font-bold text-gray-200">{file.name}</h5>
                                            <Badge className="bg-emerald-500/10 text-emerald-400 border-0 text-[10px] uppercase font-bold h-4">
                                                Ready
                                            </Badge>
                                        </div>
                                        <p className="text-xs text-gray-500">{file.size} • {file.date}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="w-8 h-8 text-gray-500 hover:text-red-400 hover:bg-white/5"
                                        onClick={() => handleDelete(file.id)}
                                    >
                                        <Trash size={16} />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="p-12 border-2 border-dashed border-[#2a2a4a] rounded-2xl flex flex-col items-center justify-center text-center">
                        <Database size={40} className="text-gray-700 mb-4" />
                        <h5 className="text-gray-400 font-bold mb-1">No sources uploaded</h5>
                        <p className="text-gray-600 text-xs text-center max-w-[200px]">Teach your agent context to make it smarter.</p>
                    </div>
                )}
            </section>
        </div>
    )
}
