'use client'

import React from 'react'
import { Activity, Bot, Zap, Cpu, Plus, ChevronRight, Clock, Target, ArrowUpRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useAgents } from '@/hooks/useAgents'
import { AgentCard } from '@/components/dashboard/AgentCard'
import { cn } from '@/lib/utils'

export default function DashboardHomePage() {
   const router = useRouter()
   const { data: agents } = useAgents()

   const stats = [
      { label: 'Active Agents', value: agents?.length || 0, icon: Bot, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
      { label: 'Total Runs (24h)', value: '1,284', icon: Activity, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
      { label: 'Avg Latency', value: '1.2s', icon: Zap, color: 'text-amber-400', bg: 'bg-amber-500/10' },
      { label: 'Token Usage', value: '82k', icon: Cpu, color: 'text-violet-400', bg: 'bg-violet-500/10' },
   ]

   const recentActivity = [
      { agent: 'Identity Resolver', status: 'completed', time: '2m ago', color: 'bg-emerald-500' },
      { agent: 'Lead Gen Scraper', status: 'running', time: 'Just now', color: 'bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]' },
      { agent: 'Support Logic', status: 'failed', time: '12m ago', color: 'bg-red-500' },
      { agent: 'Slack Assistant', status: 'completed', time: '45m ago', color: 'bg-emerald-500' },
   ]

   return (
      <div className="flex flex-col h-full bg-[#080810] text-[#f1f1f3] overflow-x-hidden">
         {/* Top Header */}
         <header className="px-8 py-6 border-b border-white/5 bg-[#080810]/50 backdrop-blur-md sticky top-0 z-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
               <div>
                  <h1 className="text-2xl font-bold text-white tracking-tight">Mainframe</h1>
                  <p className="text-gray-500 text-sm mt-1 transition-opacity hover:opacity-80">Monitoring and control hub for your AI agents.</p>
               </div>
               <button
                  onClick={() => router.push('/agents')}
                  className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
               >
                  <Plus size={16} />
                  Create Agent
               </button>
            </div>
         </header>

         <div className="flex-1 overflow-y-auto custom-scrollbar px-8 py-8 space-y-10">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
               {stats.map((stat, i) => (
                  <motion.div
                     key={stat.label}
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ delay: i * 0.05 }}
                     className="group"
                  >
                     <div className="bg-[#12121f] border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-all shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                           <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110", stat.bg)}>
                              <stat.icon size={18} className={stat.color} />
                           </div>
                           <Badge className="bg-white/5 text-[9px] text-gray-600 border-none font-bold tracking-widest uppercase">Live</Badge>
                        </div>
                        <h3 className="text-2xl font-bold text-white font-mono tracking-tighter">{stat.value}</h3>
                        <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mt-1">{stat.label}</p>
                     </div>
                  </motion.div>
               ))}
            </div>

            {/* Main Content Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-10">
               {/* Recent Agents */}
               <div className="lg:col-span-2 space-y-5">
                  <div className="flex items-center justify-between px-1">
                     <h3 className="text-[11px] font-bold uppercase tracking-widest text-[#4b4f6b]">Recent Agents</h3>
                     <button
                        onClick={() => router.push('/agents')}
                        className="text-xs text-indigo-400 font-semibold flex items-center gap-1 hover:text-indigo-300 transition-colors"
                     >
                        View all <ArrowUpRight size={14} />
                     </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {agents && agents.length > 0 ? (
                        agents.slice(0, 4).map((agent) => (
                           <AgentCard key={agent.id} agent={agent} />
                        ))
                     ) : (
                        <div className="col-span-full py-12 bg-white/3 border border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center text-center">
                           <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4">
                              <Bot size={24} className="text-gray-700" />
                           </div>
                           <p className="text-sm text-gray-600 font-medium">No agents active yet.</p>
                        </div>
                     )}
                  </div>
               </div>

               {/* Activity Feed & Tips */}
               <div className="space-y-8">
                  <section className="space-y-5">
                     <h3 className="text-[11px] font-bold uppercase tracking-widest text-[#4b4f6b] px-1">Real-time Activity</h3>
                     <div className="bg-[#12121f] border border-white/5 rounded-2xl divide-y divide-white/5 overflow-hidden shadow-sm">
                        {recentActivity.map((activity, i) => (
                           <div key={i} className="p-4 hover:bg-white/5 transition-all cursor-pointer group">
                              <div className="flex items-start gap-4">
                                 <div className={cn("mt-2 w-1.5 h-1.5 rounded-full shrink-0", activity.color)} />
                                 <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-0.5">
                                       <p className="text-xs font-bold text-gray-200 group-hover:text-indigo-400 transition-colors truncate uppercase tracking-tight">
                                          {activity.agent}
                                       </p>
                                       <span className="text-[9px] text-gray-700 font-mono whitespace-nowrap">{activity.time}</span>
                                    </div>
                                    <p className="text-[10px] text-gray-600 font-medium capitalize">{activity.status}</p>
                                 </div>
                              </div>
                           </div>
                        ))}
                     </div>
                  </section>

                  {/* Quick Tip Card */}
                  <div className="relative group overflow-hidden rounded-2xl bg-indigo-600/10 border border-indigo-500/20 p-6 shadow-lg shadow-indigo-600/5">
                     <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl -mr-10 -mt-10" />
                     <Badge className="bg-indigo-600 text-white text-[9px] border-none font-bold uppercase px-2 mb-4">Quick Tip</Badge>
                     <h4 className="text-sm font-bold text-indigo-300 mb-2">Optimize Latency</h4>
                     <p className="text-[11px] text-[#8b8fa8] leading-relaxed font-medium">
                        Use smaller system prompts to reduce TTFB by up to 40% on Claude models.
                     </p>
                  </div>
               </div>
            </div>
         </div>
      </div>
   )
}
