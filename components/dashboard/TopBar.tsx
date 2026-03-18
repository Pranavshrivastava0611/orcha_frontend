'use client'

import React from 'react'
import { Bell, Plus, Search, User, LogOut, Settings as SettingsIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'

interface TopBarProps {
    title: string
    user: any
}

export function TopBar({ title, user }: TopBarProps) {
    const handleSignOut = async () => {
        await supabase.auth.signOut()
    }

    return (
        <header className="h-16 border-b border-[#2a2a4a] bg-[#0f0f1a] flex items-center justify-between px-6 sticky top-0 z-40">
            <div className="flex items-center gap-4">
                <h1 className="text-xl font-bold">{title}</h1>
            </div>

            <div className="flex items-center gap-4">
                {/* Search */}
                <div className="hidden md:flex items-center relative w-64">
                    <Search className="absolute left-3 w-4 h-4 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search agents..."
                        className="w-full h-9 bg-[#1a1a2e] border border-[#2a2a4a] rounded-lg pl-10 pr-4 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                </div>

                {/* Notifications */}
                <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
                    <Bell size={20} />
                    <Badge className="absolute top-1.5 right-1.5 w-4 h-4 p-0 items-center justify-center bg-red-500 border-[#0f0f1a] text-[10px]">
                        2
                    </Badge>
                </button>

                {/* Action Button */}
                <Link href="/agents?new=true">
                    <Button size="sm" className="hidden sm:flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700">
                        <Plus size={16} />
                        <span>New Agent</span>
                    </Button>
                </Link>

                {/* User Profile */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Avatar className="w-8 h-8 cursor-pointer ring-0 hover:ring-2 ring-indigo-500/50 transition-all">
                            <AvatarFallback className="bg-indigo-600 text-white text-xs">
                                {user?.user_metadata?.name?.charAt(0) || user?.email?.charAt(0).toUpperCase()}
                            </AvatarFallback>
                        </Avatar>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56 bg-[#1a1a2e] border-[#2a2a4a] text-white">
                        <DropdownMenuLabel className="font-normal">
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium leading-none">{user?.user_metadata?.name || 'User'}</p>
                                <p className="text-xs leading-none text-gray-400">{user?.email}</p>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator className="bg-[#2a2a4a]" />
                        <DropdownMenuItem className="focus:bg-white/5 cursor-pointer">
                            <User className="mr-2 h-4 w-4" />
                            <span>Profile</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="focus:bg-white/5 cursor-pointer" asChild>
                            <Link href="/settings">
                                <SettingsIcon className="mr-2 h-4 w-4" />
                                <span>Settings</span>
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="bg-[#2a2a4a]" />
                        <DropdownMenuItem className="focus:bg-white/5 cursor-pointer text-red-400" onClick={handleSignOut}>
                            <LogOut className="mr-2 h-4 w-4" />
                            <span>Sign out</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    )
}
