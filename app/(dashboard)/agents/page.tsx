'use client'

import React, { useState } from 'react'
import { Plus, Search, LayoutGrid, List, Sparkles, Loader2, HeadphonesIcon, BarChart3, Code2, Mail, Bot } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog"
import { useAgents, useCreateAgent } from '@/hooks/useAgents'
import { AgentCard } from '@/components/dashboard/AgentCard'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'

const templates = [
   {
      id: 'customer-support',
      name: 'Customer Support',
      description: 'Handle inquiries 24/7',
      Icon: HeadphonesIcon,
      iconBg: 'bg-blue-500/15',
      iconColor: 'text-blue-400',
      color: 'bg-blue-500',
      prompt: 'Create a customer support agent that handles user inquiries professionally and escalates when needed'
   },
   {
      id: 'data-extraction',
      name: 'Data Extraction',
      description: 'Extract and structure data',
      Icon: BarChart3,
      iconBg: 'bg-emerald-500/15',
      iconColor: 'text-emerald-400',
      color: 'bg-emerald-500',
      prompt: 'Create a data extraction agent that searches the web and structures information into clean formats'
   },
   {
      id: 'code-reviewer',
      name: 'Code Reviewer',
      description: 'Review and improve code',
      Icon: Code2,
      iconBg: 'bg-violet-500/15',
      iconColor: 'text-violet-400',
      color: 'bg-violet-500',
      prompt: 'Create a code review agent that analyzes code quality, finds bugs, and suggests improvements'
   },
   {
      id: 'email-assistant',
      name: 'Email Assistant',
      description: 'Draft and send emails',
      Icon: Mail,
      iconBg: 'bg-amber-500/15',
      iconColor: 'text-amber-400',
      color: 'bg-amber-500',
      prompt: 'Create an email assistant agent that drafts professional emails and manages email workflows'
   },
]

export default function AgentsPage() {
   const router = useRouter()
   const [view, setView] = useState<'grid' | 'list'>('grid')
   const [search, setSearch] = useState('')
   const [isGeneratorOpen, setIsGeneratorOpen] = useState(false)
   const [generatorInput, setGeneratorInput] = useState('')
   const [isGenerating, setIsGenerating] = useState(false)

   const { data: agents, isLoading } = useAgents()
   const createAgent = useCreateAgent()

   const filteredAgents = agents?.filter(a =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      (a.description && a.description.toLowerCase().includes(search.toLowerCase()))
   )

   const handleTemplateClick = async (template: typeof templates[0]) => {
      setGeneratorInput(template.prompt)
      setIsGeneratorOpen(true)
   }

   const handleCreateAgent = async () => {
      if (!generatorInput.trim()) return
      setIsGenerating(true)
      try {
         const newAgent = await createAgent.mutateAsync(generatorInput)
         setIsGeneratorOpen(false)
         setGeneratorInput('')
         router.push(`/agents/${newAgent.id}`)
      } catch (err) {
         console.error(err)
      } finally {
         setIsGenerating(false)
      }
   }

   return (
      <div className="flex flex-col h-full bg-[#080810] text-[#f1f1f3] overflow-hidden">
         {/* Top Bar */}
         <div className="flex items-center justify-between px-8 py-4 border-b border-white/5 bg-[#080810]/80 backdrop-blur-md sticky top-0 z-10">
            <h1 className="text-xl font-semibold text-white">Agents</h1>
            <div className="flex items-center gap-3">
               <div className="relative group">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-indigo-400 transition-colors" />
                  <input
                     placeholder="Search agents..."
                     className="bg-white/5 border border-white/8 rounded-lg pl-8 pr-4 py-2 text-sm text-gray-300 placeholder:text-gray-600 focus:outline-none focus:border-indigo-500/50 w-56 transition-all"
                     value={search}
                     onChange={(e) => setSearch(e.target.value)}
                  />
               </div>
               <button
                  onClick={() => setIsGeneratorOpen(true)}
                  className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
               >
                  <Plus size={15} />
                  New Agent
               </button>
            </div>
         </div>

         <div className="flex-1 overflow-y-auto custom-scrollbar px-8 py-6">
            {/* Agent Fleet Header */}
            <div className="mb-8">
               <h2 className="text-2xl font-bold text-white tracking-tight">Agent Fleet</h2>
               <p className="text-gray-500 text-sm mt-1">Manage and deploy your autonomous agents.</p>
            </div>

            {/* Templates Section */}
            <div className="mb-10">
               <p className="text-[11px] font-semibold text-gray-600 uppercase tracking-widest mb-4">
                  Templates
               </p>
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {templates.map((t) => (
                     <button
                        key={t.id}
                        onClick={() => handleTemplateClick(t)}
                        className="group relative overflow-hidden rounded-xl border border-white/8 bg-[#12121f] hover:border-indigo-500/40 hover:bg-[#1a1a2e] transition-all duration-200 p-4 text-left shadow-sm active:scale-[0.98]"
                     >
                        {/* Gradient orb in corner */}
                        <div className={cn(
                           "absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-10 group-hover:opacity-30 transition-opacity",
                           t.color
                        )} />

                        <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center mb-3 transition-colors", t.iconBg)}>
                           <t.Icon size={18} className={t.iconColor} />
                        </div>
                        <p className="text-sm font-semibold text-gray-200 group-hover:text-white transition-colors">
                           {t.name}
                        </p>
                        <p className="text-xs text-gray-500 mt-1 line-clamp-1">{t.description}</p>
                     </button>
                  ))}
               </div>
            </div>

            {/* Action buttons row */}
            <div className="flex items-center gap-3 mb-8">
               <button
                  onClick={() => setIsGeneratorOpen(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium hover:bg-indigo-600/20 transition-all active:scale-95"
               >
                  <Sparkles size={14} />
                  AI Generator
               </button>
               <button
                  onClick={() => { }} // Manual build route or logic
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/8 text-gray-300 text-sm font-medium hover:bg-white/8 transition-all active:scale-95"
               >
                  <Plus size={14} />
                  Manual Build
               </button>
               <div className="ml-auto flex items-center gap-1.5 p-1 bg-white/5 rounded-lg border border-white/5 shadow-inner">
                  <button
                     className={cn(
                        "p-1.5 rounded-md transition-all",
                        view === 'grid'
                           ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-sm"
                           : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                     )}
                     onClick={() => setView('grid')}
                  >
                     <LayoutGrid size={14} />
                  </button>
                  <button
                     className={cn(
                        "p-1.5 rounded-md transition-all",
                        view === 'list'
                           ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-sm"
                           : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                     )}
                     onClick={() => setView('list')}
                  >
                     <List size={14} />
                  </button>
               </div>
            </div>

            {/* Agent Cards Grid */}
            <section>
               {isLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                     {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="h-48 bg-[#12121f] border border-white/8 rounded-xl animate-pulse" />)}
                  </div>
               ) : (
                  <>
                     {filteredAgents && filteredAgents.length > 0 ? (
                        <div className={cn(
                           view === 'grid'
                              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                              : "flex flex-col gap-3"
                        )}>
                           <AnimatePresence mode="popLayout">
                              {filteredAgents.map((agent, i) => (
                                 <motion.div
                                    key={agent.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ delay: i * 0.05 }}
                                 >
                                    <AgentCard agent={agent} view={view} />
                                 </motion.div>
                              ))}
                           </AnimatePresence>
                        </div>
                     ) : (
                        <div className="flex flex-col items-center justify-center py-24 animate-in fade-in zoom-in-95 duration-500">
                           <div className="w-16 h-16 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(99,102,241,0.1)]">
                              <Bot size={28} className="text-indigo-400" />
                           </div>
                           <h3 className="text-lg font-semibold text-gray-300 mb-2">No agents yet</h3>
                           <p className="text-sm text-gray-600 mb-6 text-center max-w-sm font-medium">
                              Create your first agent using a template above or describe what you need.
                           </p>
                           <button
                              onClick={() => setIsGeneratorOpen(true)}
                              className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
                           >
                              <Sparkles size={15} />
                              Create with AI
                           </button>
                        </div>
                     )}
                  </>
               )}
            </section>
         </div>

         {/* AI Generator Dialog */}
         <Dialog open={isGeneratorOpen} onOpenChange={setIsGeneratorOpen}>
            <DialogContent className="bg-[#12121f] border border-white/10 rounded-2xl max-w-lg p-0 overflow-hidden text-[#f1f1f3] shadow-2xl">
               {/* Top gradient bar */}
               <div className="h-1 bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600" />

               <div className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                     <div className="w-9 h-9 rounded-xl bg-indigo-600/15 border border-indigo-500/20 flex items-center justify-center">
                        <Sparkles size={16} className="text-indigo-400" />
                     </div>
                     <div>
                        <h2 className="text-base font-semibold text-white">Create with AI</h2>
                        <p className="text-xs text-gray-500">Describe your agent and Claude will configure it</p>
                     </div>
                  </div>

                  <textarea
                     value={generatorInput}
                     onChange={(e) => setGeneratorInput(e.target.value)}
                     placeholder="e.g. An agent that monitors emails and summarizes technical requests into Slack weekly."
                     rows={4}
                     className="w-full bg-[#0d0d1a] border border-white/8 rounded-xl px-4 py-3 text-sm text-gray-200 placeholder:text-gray-700 focus:outline-none focus:border-indigo-500/50 resize-none transition-all"
                  />

                  {/* Example prompts */}
                  <div className="mt-4 flex flex-wrap gap-2">
                     {[
                        'Research assistant with web search',
                        'Daily news digest via Telegram',
                        'Customer support bot',
                     ].map((example) => (
                        <button
                           key={example}
                           onClick={() => setGeneratorInput(example)}
                           className="text-xs px-3 py-1 rounded-full bg-white/5 text-gray-500 hover:text-gray-300 hover:bg-white/8 border border-white/5 transition-colors active:scale-95"
                        >
                           {example}
                        </button>
                     ))}
                  </div>

                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
                     <p className="text-[10px] text-gray-600 font-mono tracking-tight">
                        {generatorInput.length}/500 characters
                     </p>
                     <div className="flex gap-2">
                        <DialogClose asChild>
                           <button className="px-4 py-2 text-sm text-gray-500 hover:text-gray-300 transition-colors">
                              Cancel
                           </button>
                        </DialogClose>
                        <button
                           onClick={handleCreateAgent}
                           disabled={!generatorInput.trim() || isGenerating}
                           className="flex items-center gap-2 px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium transition-all shadow-lg shadow-indigo-600/20"
                        >
                           {isGenerating ? (
                              <>
                                 <Loader2 size={14} className="animate-spin" />
                                 Generating...
                              </>
                           ) : (
                              <>
                                 <Sparkles size={14} />
                                 Generate Agent
                              </>
                           )}
                        </button>
                     </div>
                  </div>
               </div>
            </DialogContent>
         </Dialog>
      </div>
   )
}
