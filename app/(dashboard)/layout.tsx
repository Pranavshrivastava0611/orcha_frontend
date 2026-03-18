'use client'

import React, { useEffect, useState } from 'react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { TopBar } from '@/components/dashboard/TopBar'
import { supabase } from '@/lib/supabase'
import { useRouter, usePathname } from 'next/navigation'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState<any>(null)
    const router = useRouter()
    const pathname = usePathname()

    useEffect(() => {
        const checkUser = async () => {
            const { data: { session } } = await supabase.auth.getSession()
            if (!session) {
                router.push('/login')
            } else {
                setUser(session.user)
                setLoading(false)
            }
        }
        checkUser()
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            if (!session) router.push('/login')
            else setUser(session.user)
        })
        return () => subscription.unsubscribe()
    }, [router])

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0f0f1a] flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
            </div>
        )
    }

    const getPageTitle = () => {
        if (pathname === '/home') return 'Home'
        if (pathname.startsWith('/agents')) return 'Agents'
        if (pathname === '/tools') return 'Tools'
        if (pathname === '/settings') return 'Settings'
        return 'Dashboard'
    }

    const showTopBar = !pathname.startsWith('/agents') && pathname !== '/home'

    return (
        <div className="flex min-h-screen bg-[#080810] text-[#f1f1f3]">
            <Sidebar user={user} />
            <div className="flex-1 flex flex-col min-w-0 transition-all duration-300">
                {showTopBar && <TopBar title={getPageTitle()} user={user} />}
                <main className={cn(
                    "flex-1 overflow-y-auto",
                    showTopBar ? "p-4 md:p-8" : "p-0"
                )}>
                    {children}
                </main>
            </div>
        </div>
    )
}
