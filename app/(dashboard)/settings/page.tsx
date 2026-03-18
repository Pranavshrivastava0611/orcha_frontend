'use client'

import React, { useState } from 'react'
import { User, Settings, Key, CreditCard, Trash2, LogOut, Camera, Check, Copy, AlertTriangle, Loader2, ShieldCheck, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { useSupabase } from '@/lib/supabase'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState('profile')
    const { supabase, session } = useSupabase()
    const router = useRouter()
    const user = session?.user

    const handleLogout = async () => {
        await supabase.auth.signOut()
        router.refresh()
        router.push('/login')
    }

    const sections = [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'api-keys', label: 'API Keys', icon: Key },
        { id: 'billing', label: 'Billing', icon: CreditCard },
    ]

    return (
        <div className="space-y-12 max-w-5xl pb-20">
            <header className="flex items-center justify-between border-b border-[#2a2a4a] pb-8">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400"><Settings size={24} /></div>
                    <div>
                        <h2 className="text-3xl font-extrabold tracking-tight">System Settings</h2>
                        <p className="text-sm text-gray-500 font-medium">Manage your personal preferences and access.</p>
                    </div>
                </div>
                <Button variant="ghost" className="text-red-400 hover:text-red-300 hover:bg-red-500/10 gap-2 font-bold uppercase tracking-widest text-[11px] h-10 px-6 rounded-full border border-red-500/20" onClick={handleLogout}>
                    <LogOut size={16} /> Log out
                </Button>
            </header>

            <Tabs value={activeTab} onValueChange={setActiveTab} orientation="vertical">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                    <aside className="lg:col-span-1">
                        <TabsList className="bg-transparent flex flex-col items-start gap-1 p-0 h-auto w-full">
                            {sections.map((s) => (
                                <TabsTrigger key={s.id} value={s.id} className="w-full justify-start rounded-xl px-4 py-3.5 text-sm font-bold data-[state=active]:bg-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-lg text-gray-500 hover:text-white hover:bg-white/5 gap-3">
                                    <s.icon size={18} /> {s.label}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                    </aside>
                    <div className="lg:col-span-3">
                        <AnimatePresence mode="wait">
                            <TabsContent value="profile" className="m-0 focus:outline-none"><ProfileSettings user={user} /></TabsContent>
                            <TabsContent value="api-keys" className="m-0 focus:outline-none"><ApiKeysSettings /></TabsContent>
                            <TabsContent value="billing" className="m-0 focus:outline-none"><BillingSettings /></TabsContent>
                        </AnimatePresence>
                    </div>
                </div>
            </Tabs>
        </div>
    )
}

function ProfileSettings({ user }: { user: any }) {
    const [name, setName] = useState(user?.user_metadata?.full_name || '')
    const [isUpdating, setIsUpdating] = useState(false)

    return (
        <div className="space-y-8">
            <div className="flex items-center gap-8 mb-12">
                <div className="relative group">
                    <Avatar className="w-24 h-24 border-2 border-[#2a2a4a] group-hover:border-indigo-500 transition-colors shadow-2xl">
                        <AvatarImage src={user?.user_metadata?.avatar_url} />
                        <AvatarFallback className="bg-indigo-600 text-3xl font-bold uppercase">{user?.email?.[0]}</AvatarFallback>
                    </Avatar>
                    <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-indigo-600 border-2 border-[#1a1a2e] flex items-center justify-center text-white shadow-lg hover:scale-110 transition-all"><Camera size={14} /></button>
                </div>
                <div className="space-y-1">
                    <h3 className="text-xl font-bold">{user?.email}</h3>
                    <p className="text-sm text-gray-500">Connected via {user?.app_metadata?.provider || 'Email'}</p>
                    <Badge className="bg-emerald-500/10 text-emerald-400 border-0 text-[10px] font-bold uppercase px-3 mt-2">Verified</Badge>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Display Name</label>
                    <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="bg-[#1a1a2e] border-[#2a2a4a] h-12 rounded-xl focus:border-indigo-500/50" />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Email</label>
                    <Input value={user?.email} disabled className="bg-[#1a1a2e]/50 border-white/5 h-12 rounded-xl text-gray-600" />
                </div>
            </div>
            <div className="flex justify-end pt-8">
                <Button className="bg-indigo-600 hover:bg-indigo-700 font-bold px-10 h-12 rounded-xl shadow-2xl" onClick={() => { setIsUpdating(true); setTimeout(() => { setIsUpdating(false); toast.success('Profile updated') }, 1000) }} disabled={isUpdating}>
                    {isUpdating ? <Loader2 size={18} className="animate-spin" /> : 'Save Profile'}
                </Button>
            </div>
            <div className="h-px bg-[#2a2a4a] my-12" />
            <div className="p-8 border border-red-500/20 bg-red-500/5 rounded-2xl space-y-4">
                <div className="flex items-center gap-3 text-red-400"><AlertTriangle size={20} /><h4 className="font-bold text-lg">Danger Zone</h4></div>
                <p className="text-sm text-red-400/80 max-w-lg leading-relaxed font-medium">Deleting your account is permanent and removes all agents, tools, and history.</p>
                <Button variant="outline" className="border-red-500/30 text-red-400 bg-transparent hover:bg-red-500/10 font-bold h-11 px-8 rounded-xl">Delete my account</Button>
            </div>
        </div>
    )
}

function ApiKeysSettings() {
    const [keys] = useState([
        { id: 'ak_8291', name: 'Production', key: 'orcha_live_9281...k82', date: 'Oct 12, 2026' },
        { id: 'ak_8292', name: 'Test/Dev', key: 'orcha_test_1032...x12', date: 'Nov 4, 2026' },
    ])
    const [isCopied, setIsCopied] = useState<string | null>(null)

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div><h3 className="text-xl font-bold mb-1">API Authentication</h3><p className="text-sm text-gray-500">Use these keys to trigger agents programmatically.</p></div>
                <Button className="bg-indigo-600 hover:bg-indigo-700 font-bold h-10 px-6 rounded-xl gap-2"><Plus size={18} /> Create Key</Button>
            </div>
            <div className="space-y-3">
                {keys.map((k) => (
                    <div key={k.id} className="p-5 bg-[#1a1a2e] border border-[#2a2a4a] rounded-xl flex items-center justify-between group transition-all hover:bg-[#1f1f3a] hover:border-indigo-500/30">
                        <div className="flex items-center gap-6">
                            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400"><Key size={18} /></div>
                            <div><h4 className="text-sm font-bold text-gray-200">{k.name}</h4><span className="text-[11px] text-gray-600 font-mono">{k.key}</span></div>
                        </div>
                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
                            <Button variant="ghost" size="icon" className="w-9 h-9 text-gray-500 hover:text-white" onClick={() => { setIsCopied(k.id); setTimeout(() => setIsCopied(null), 2000); toast.success('Key copied') }}>
                                {isCopied === k.id ? <Check size={16} /> : <Copy size={16} />}
                            </Button>
                            <Button variant="ghost" size="icon" className="w-9 h-9 text-gray-500 hover:text-red-400"><Trash2 size={16} /></Button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="p-8 border-2 border-dashed border-[#2a2a4a] rounded-2xl bg-indigo-500/5">
                <div className="flex items-start gap-4">
                    <ShieldCheck size={24} className="text-indigo-400 shrink-0 mt-1" />
                    <div><h4 className="font-bold text-gray-200 mb-2">Recommendations</h4><ul className="text-xs text-gray-500 space-y-1 list-disc pl-4"><li>Never expose production keys in client-side code.</li><li>Rotate keys every 90 days.</li><li>Use environment variables on your server.</li></ul></div>
                </div>
            </div>
        </div>
    )
}

function BillingSettings() {
    return (
        <div className="space-y-8">
            <h3 className="text-xl font-bold border-b border-[#2a2a4a] pb-4">Subscription Plan</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="bg-gradient-to-br from-[#1a1040] to-[#1a1a2e] border-indigo-500/30 text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 p-4"><Badge className="bg-indigo-600 text-white border-0 font-bold">CURRENT</Badge></div>
                    <CardHeader className="p-8">
                        <CardTitle className="text-sm uppercase tracking-widest text-indigo-300 font-bold mb-2">Professional</CardTitle>
                        <div className="flex items-baseline gap-2"><h3 className="text-4xl font-extrabold">$29</h3><span className="text-gray-400 text-sm">/ month</span></div>
                    </CardHeader>
                    <CardContent className="px-8 pb-8 space-y-6">
                        {['Unlimited Agents', '100,000 runs/month', 'Priority orchestration', 'Custom tools & MCP'].map(f => (
                            <div key={f} className="flex items-center gap-3 text-sm font-medium"><Check size={16} className="text-indigo-400" /> {f}</div>
                        ))}
                        <Button className="w-full bg-white text-indigo-900 hover:bg-gray-100 font-bold h-12 rounded-xl text-lg mt-4">Manage</Button>
                    </CardContent>
                </Card>
                <div className="space-y-6">
                    <section>
                        <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4 px-1">Usage (This month)</h4>
                        <div className="space-y-4">
                            <div className="space-y-2"><div className="flex justify-between text-xs font-bold uppercase px-1"><span className="text-gray-400">Agent Runs</span><span className="text-indigo-400">12,402 / 100k</span></div><div className="h-2 bg-[#1a1a2e] rounded-full border border-[#2a2a4a] overflow-hidden"><div className="h-full bg-indigo-500 w-[12.4%]" /></div></div>
                            <div className="space-y-2"><div className="flex justify-between text-xs font-bold uppercase px-1"><span className="text-gray-400">Storage</span><span className="text-violet-400">1.2GB / 10GB</span></div><div className="h-2 bg-[#1a1a2e] rounded-full border border-[#2a2a4a] overflow-hidden"><div className="h-full bg-violet-500 w-[12%]" /></div></div>
                        </div>
                    </section>
                    <Card className="bg-[#1a1a2e] border-[#2a2a4a] text-white">
                        <CardHeader className="p-6"><h5 className="font-bold flex items-center gap-2"><CreditCard size={18} className="text-gray-500" /> Payment Method</h5></CardHeader>
                        <CardContent className="px-6 pb-6 pt-0">
                            <div className="flex items-center justify-between p-4 bg-[#0f0f1a] border border-[#2a2a4a] rounded-xl">
                                <div className="flex items-center gap-4"><div className="w-10 h-7 bg-white/5 rounded border border-white/10 flex items-center justify-center text-[8px] font-bold text-gray-600 uppercase">Visa</div><div className="text-sm font-medium font-mono text-gray-200">&bull;&bull;&bull;&bull; 4242</div></div>
                                <Button variant="ghost" size="sm" className="text-gray-600 hover:text-white h-auto p-1 font-bold">Edit</Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
