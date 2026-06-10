'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
    LayoutDashboard,
    Bot,
    Wrench,
    BookOpen,
    Settings,
    LogOut,
    ChevronLeft,
    ChevronRight,
    Zap,
    Activity,
} from 'lucide-react'
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/ui/tooltip'
import { useAppStore } from '@/lib/store'
import { supabase } from '@/lib/supabase'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import { useAgents } from '@/hooks/useAgents'

export function Sidebar({ user }: { user: any }) {
    const pathname = usePathname()
    const { sidebarOpen, toggleSidebar } = useAppStore()
    const { data: agents } = useAgents()

    const activeCount = agents?.filter(a => a.status === 'published').length ?? 0

    const navItems = [
        { name: 'Dashboard', href: '/home', icon: LayoutDashboard },
        { name: 'Agents', href: '/agents', icon: Bot },
        { name: 'Tools', href: '/tools', icon: Wrench },
        { name: 'Knowledge', href: '/knowledge', icon: BookOpen },
        { name: 'Settings', href: '/settings', icon: Settings },
    ]

    const handleSignOut = async () => {
        await supabase.auth.signOut()
    }

    return (
        <aside
            className={cn(
                "relative h-screen flex flex-col transition-all duration-300 z-50 border-r border-border-primary",
                sidebarOpen ? 'w-[240px]' : 'w-[64px]'
            )}
            style={{ background: 'var(--bg-sidebar)' }}
        >
            {/* Logo */}
            <div className="flex items-center gap-3 px-4 py-5 overflow-hidden">
                <div className="w-8 h-8 rounded-lg bg-accent-indigo flex items-center justify-center shrink-0 shadow-lg shadow-accent-indigo/25">
                    <Zap size={16} className="text-white" />
                </div>
                <AnimatePresence>
                    {sidebarOpen && (
                        <motion.span
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -8 }}
                            className="text-text-primary font-display font-bold text-[15px] tracking-tight whitespace-nowrap"
                        >
                            Orcha
                        </motion.span>
                    )}
                </AnimatePresence>
            </div>

            {/* Workspace label */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="px-5 pb-4 overflow-hidden"
                    >
                        <p className="label-xs">Workspace</p>
                        <p className="text-xs text-text-secondary mt-0.5 truncate font-medium">
                            {user?.user_metadata?.name || user?.email?.split('@')[0]}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Navigation */}
            <nav className="flex-1 flex flex-col gap-0.5 px-2 mt-1">
                <TooltipProvider delayDuration={0}>
                    {navItems.map((item, i) => {
                        const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
                        return (
                            <Tooltip key={item.name}>
                                <TooltipTrigger asChild>
                                    <Link
                                        href={item.href}
                                        className={cn(
                                            "flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] transition-all duration-150 overflow-hidden group relative",
                                            isActive
                                                ? "bg-accent-indigo/10 text-accent-indigo font-semibold"
                                                : "text-text-muted hover:text-text-secondary hover:bg-white/[0.03]"
                                        )}
                                    >
                                        {isActive && (
                                            <motion.div
                                                layoutId="sidebar-active"
                                                className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-accent-indigo"
                                                transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                                            />
                                        )}
                                        <item.icon
                                            size={18}
                                            className={cn(
                                                "shrink-0 transition-colors",
                                                isActive ? "text-accent-indigo" : "text-text-disabled group-hover:text-text-muted"
                                            )}
                                        />
                                        <AnimatePresence>
                                            {sidebarOpen && (
                                                <motion.span
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    exit={{ opacity: 0 }}
                                                    className="whitespace-nowrap"
                                                >
                                                    {item.name}
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </Link>
                                </TooltipTrigger>
                                {!sidebarOpen && (
                                    <TooltipContent
                                        side="right"
                                        className="bg-bg-elevated border-border-primary text-text-primary text-xs"
                                    >
                                        {item.name}
                                    </TooltipContent>
                                )}
                            </Tooltip>
                        )
                    })}
                </TooltipProvider>
            </nav>

            {/* Active agents counter */}
            {activeCount > 0 && (
                <div className={cn(
                    "mx-3 mb-2 px-3 py-2 rounded-lg bg-accent-emerald/5 border border-accent-emerald/10 flex items-center gap-2",
                    !sidebarOpen && "justify-center px-0"
                )}>
                    <div className="relative">
                        <Activity size={14} className="text-accent-emerald" />
                        <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-accent-emerald status-pulse" />
                    </div>
                    <AnimatePresence>
                        {sidebarOpen && (
                            <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="text-[11px] text-accent-emerald font-semibold"
                            >
                                {activeCount} agent{activeCount !== 1 ? 's' : ''} active
                            </motion.span>
                        )}
                    </AnimatePresence>
                </div>
            )}

            {/* Collapse toggle */}
            <button
                onClick={toggleSidebar}
                className="mx-auto mb-2 p-2 flex items-center justify-center text-text-disabled hover:text-text-secondary transition-colors rounded-lg hover:bg-white/[0.03]"
            >
                {sidebarOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
            </button>

            {/* User */}
            <div className="border-t border-border-primary p-3">
                <div className={cn(
                    "flex items-center gap-2.5 p-2 rounded-lg hover:bg-white/[0.03] cursor-pointer group transition-colors",
                    !sidebarOpen && "justify-center"
                )}>
                    <div className="w-8 h-8 rounded-full bg-accent-indigo/20 border border-accent-indigo/20 flex items-center justify-center text-xs font-bold text-accent-indigo shrink-0 uppercase">
                        {user?.user_metadata?.name?.[0] || user?.email?.[0] || 'U'}
                    </div>
                    <AnimatePresence>
                        {sidebarOpen && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex-1 min-w-0"
                            >
                                <p className="text-xs font-medium text-text-primary truncate">
                                    {user?.user_metadata?.name || user?.email?.split('@')[0]}
                                </p>
                                <p className="text-[10px] text-text-disabled truncate">{user?.email}</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                    {sidebarOpen && (
                        <LogOut
                            size={14}
                            className="text-text-disabled hover:text-accent-red transition-colors ml-auto shrink-0 cursor-pointer"
                            onClick={(e) => {
                                e.stopPropagation()
                                handleSignOut()
                            }}
                        />
                    )}
                </div>
            </div>
        </aside>
    )
}
