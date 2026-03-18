'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
    House,
    Bot,
    Wrench,
    Settings,
    LogOut,
    ChevronLeft,
    ChevronRight,
    Sparkles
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

export function Sidebar({ user }: { user: any }) {
    const pathname = usePathname()
    const { sidebarOpen, toggleSidebar } = useAppStore()

    const navItems = [
        { name: 'Home', href: '/home', icon: House },
        { name: 'Agents', href: '/agents', icon: Bot },
        { name: 'Tools', href: '/tools', icon: Wrench },
        { name: 'Settings', href: '/settings', icon: Settings },
    ]

    const handleSignOut = async () => {
        await supabase.auth.signOut()
    }

    return (
        <aside
            className={cn(
                "relative h-screen bg-[#0d0d1a] border-r border-white/5 flex flex-col transition-all duration-300 z-50",
                sidebarOpen ? 'w-[200px]' : 'w-[56px]'
            )}
        >
            {/* Top section: Logo */}
            <div className="flex items-center gap-2.5 px-4 py-5 overflow-hidden">
                <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-600/20">
                    <Sparkles size={14} className="text-white" />
                </div>
                {sidebarOpen && (
                    <span className="text-white font-semibold text-sm tracking-wide whitespace-nowrap">AgentOS</span>
                )}
            </div>

            {/* Workspace section */}
            {sidebarOpen && (
                <div className="px-4 py-1 mb-4 animate-in fade-in slide-in-from-left-2 duration-300 fill-mode-forwards">
                    <p className="text-[10px] font-medium text-gray-600 uppercase tracking-widest">Workspace</p>
                    <p className="text-xs text-gray-400 mt-0.5 truncate font-medium">{user?.user_metadata?.name || user?.email?.split('@')[0]}</p>
                </div>
            )}

            {/* Navigation links */}
            <nav className="flex-1 flex flex-col gap-1 px-2">
                <TooltipProvider delayDuration={0}>
                    {navItems.map((item) => {
                        const isActive = pathname.startsWith(item.href)
                        return (
                            <Tooltip key={item.name}>
                                <TooltipTrigger asChild>
                                    <Link
                                        href={item.href}
                                        className={cn(
                                            "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-150 overflow-hidden group",
                                            isActive
                                                ? "bg-indigo-600/15 text-indigo-300 border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.1)]"
                                                : "text-gray-500 hover:text-gray-200 hover:bg-white/5"
                                        )}
                                    >
                                        <item.icon size={16} className={cn("shrink-0", isActive ? "text-indigo-400" : "text-gray-500 group-hover:text-gray-300")} />
                                        {sidebarOpen && <span className="font-medium whitespace-nowrap">{item.name}</span>}
                                    </Link>
                                </TooltipTrigger>
                                {!sidebarOpen && (
                                    <TooltipContent side="right" className="bg-[#12121f] border-white/10 text-white text-xs">
                                        {item.name}
                                    </TooltipContent>
                                )}
                            </Tooltip>
                        )
                    })}
                </TooltipProvider>
            </nav>

            {/* Toggle footer */}
            <button
                onClick={toggleSidebar}
                className="p-4 flex items-center justify-center text-gray-600 hover:text-white transition-colors border-t border-white/5"
            >
                {sidebarOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
            </button>

            {/* Bottom section: User profile */}
            <div className="border-t border-white/5 p-3">
                <div className={cn(
                    "flex items-center gap-2.5 p-2 rounded-lg hover:bg-white/5 cursor-pointer group transition-colors",
                    !sidebarOpen && "justify-center"
                )}>
                    <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold text-white shadow-md shadow-indigo-600/20 shrink-0 uppercase">
                        {user?.user_metadata?.name?.[0] || user?.email?.[0] || 'U'}
                    </div>
                    {sidebarOpen && (
                        <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-gray-200 truncate">{user?.user_metadata?.name || user?.email?.split('@')[0]}</p>
                            <p className="text-[10px] text-gray-500 truncate">{user?.email}</p>
                        </div>
                    )}
                    {sidebarOpen && (
                        <LogOut
                            size={14}
                            className="text-gray-600 hover:text-red-400 transition-colors ml-auto"
                            onClick={(e: React.MouseEvent) => {
                                e.stopPropagation();
                                handleSignOut();
                            }}
                        />
                    )}
                </div>
            </div>
        </aside>
    )
}
