'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
    User, Shield, Key, CreditCard, Bell,
    Lock, Eye, EyeOff, Plus, Trash2, Copy, Check
} from 'lucide-react'
import { Switch } from '@/components/ui/switch'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

type SettingsTab = 'profile' | 'vault' | 'api' | 'billing' | 'notifications'

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState<SettingsTab>('profile')

    const tabs = [
        { id: 'profile' as const, label: 'Profile', icon: User },
        { id: 'vault' as const, label: 'Credentials Vault', icon: Shield },
        { id: 'api' as const, label: 'API Keys', icon: Key },
        { id: 'billing' as const, label: 'Billing', icon: CreditCard },
        { id: 'notifications' as const, label: 'Notifications', icon: Bell },
    ]

    return (
        <div className="flex-1 overflow-y-auto custom-scrollbar">
            <header className="px-8 py-6 border-b border-border-primary sticky top-0 z-10 bg-bg-primary/80 backdrop-blur-xl">
                <h1 className="text-2xl font-display font-bold text-text-primary tracking-tight">Settings</h1>
                <p className="text-text-muted text-sm mt-0.5">Manage your account, credentials, and preferences.</p>
            </header>

            <div className="flex px-8 py-8 gap-8">
                {/* Tab bar */}
                <nav className="w-[200px] shrink-0 space-y-0.5">
                    {tabs.map(t => (
                        <button
                            key={t.id}
                            onClick={() => setActiveTab(t.id)}
                            className={cn(
                                "flex items-center gap-2.5 w-full px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all text-left relative",
                                activeTab === t.id
                                    ? "bg-accent-indigo/10 text-accent-indigo"
                                    : "text-text-muted hover:text-text-secondary hover:bg-white/[0.03]"
                            )}
                        >
                            <t.icon size={15} className={cn(activeTab === t.id ? "text-accent-indigo" : "text-text-disabled")} />
                            {t.label}
                        </button>
                    ))}
                </nav>

                {/* Content */}
                <div className="flex-1 max-w-2xl">
                    {activeTab === 'profile' && <ProfileTab />}
                    {activeTab === 'vault' && <VaultTab />}
                    {activeTab === 'api' && <ApiKeysTab />}
                    {activeTab === 'billing' && <BillingTab />}
                    {activeTab === 'notifications' && <NotificationsTab />}
                </div>
            </div>
        </div>
    )
}

function ProfileTab() {
    return (
        <div className="space-y-6">
            <h3 className="text-lg font-display font-bold text-text-primary">Profile</h3>
            <div className="surface-card p-6 space-y-5">
                <div className="space-y-2">
                    <label className="label-xs">Display Name</label>
                    <input className="w-full h-11 px-3.5 rounded-lg bg-bg-elevated border border-border-primary text-sm text-text-primary focus:outline-none focus:border-accent-indigo/40 transition-colors" defaultValue="User" />
                </div>
                <div className="space-y-2">
                    <label className="label-xs">Email</label>
                    <input className="w-full h-11 px-3.5 rounded-lg bg-bg-elevated border border-border-primary text-sm text-text-muted cursor-not-allowed" disabled defaultValue="user@example.com" />
                </div>
                <button className="bg-accent-indigo hover:bg-accent-indigo/90 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all shadow-lg shadow-accent-indigo/20 active:scale-95">
                    Save Changes
                </button>
            </div>
        </div>
    )
}

function VaultTab() {
    const [showValues, setShowValues] = useState<Record<string, boolean>>({})
    const credentials = [
        { id: '1', name: 'TELEGRAM_BOT_TOKEN', service: 'Telegram', lastUsed: '2h ago', created: '3 days ago', value: 'bot12345:ABCdef...' },
        { id: '2', name: 'OPENAI_API_KEY', service: 'OpenAI', lastUsed: '1h ago', created: '1 week ago', value: 'sk-proj-abc123...' },
    ]

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-display font-bold text-text-primary">Credentials Vault</h3>
                <button
                    onClick={() => toast.info('Add credential modal coming soon')}
                    className="flex items-center gap-2 bg-accent-indigo hover:bg-accent-indigo/90 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-all active:scale-95"
                >
                    <Plus size={14} />
                    Add Credential
                </button>
            </div>

            <div className="p-3 bg-accent-emerald/5 border border-accent-emerald/10 rounded-lg flex items-center gap-2">
                <Lock size={14} className="text-accent-emerald shrink-0" />
                <span className="text-[11px] text-accent-emerald/80 font-medium">All credentials are encrypted with AES-256-CBC at rest.</span>
            </div>

            <div className="space-y-2">
                {credentials.map(cred => (
                    <div key={cred.id} className="surface-card p-4 flex items-center justify-between group hover:bg-bg-elevated transition-all">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-accent-amber/10 border border-accent-amber/15 flex items-center justify-center text-accent-amber">
                                <Shield size={16} />
                            </div>
                            <div>
                                <h5 className="text-sm font-semibold text-text-primary font-mono">{cred.name}</h5>
                                <p className="text-[10px] text-text-muted">{cred.service} • Last used {cred.lastUsed}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-[11px] text-text-muted font-mono">
                                {showValues[cred.id] ? cred.value : '••••••••••••'}
                            </span>
                            <button
                                onClick={() => setShowValues(prev => ({ ...prev, [cred.id]: !prev[cred.id] }))}
                                className="p-1.5 rounded-md text-text-disabled hover:text-text-muted transition-colors"
                            >
                                {showValues[cred.id] ? <EyeOff size={14} /> : <Eye size={14} />}
                            </button>
                            <button className="p-1.5 rounded-md text-text-disabled hover:text-accent-red transition-colors opacity-0 group-hover:opacity-100">
                                <Trash2 size={14} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

function ApiKeysTab() {
    const [copied, setCopied] = useState(false)
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-display font-bold text-text-primary">API Keys</h3>
                <button className="flex items-center gap-2 bg-accent-indigo hover:bg-accent-indigo/90 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-all active:scale-95">
                    <Plus size={14} />
                    Generate Key
                </button>
            </div>
            <div className="surface-card p-4 flex items-center justify-between">
                <div>
                    <h5 className="text-sm font-semibold text-text-primary">Production Key</h5>
                    <p className="text-[11px] text-text-muted font-mono mt-0.5">orcha_live_sk_•••••••••••••• </p>
                </div>
                <button
                    onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 2000); toast.success('API key copied') }}
                    className="p-2 rounded-md text-text-disabled hover:text-accent-indigo transition-colors"
                >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
            </div>
        </div>
    )
}

function BillingTab() {
    return (
        <div className="space-y-6">
            <h3 className="text-lg font-display font-bold text-text-primary">Billing</h3>
            <div className="surface-card p-6 space-y-5">
                <div className="flex items-center justify-between">
                    <div>
                        <h4 className="text-sm font-semibold text-text-primary">Current Plan</h4>
                        <p className="text-xs text-text-muted mt-0.5">Free tier</p>
                    </div>
                    <span className="text-[10px] px-2.5 py-1 rounded-full bg-accent-indigo/10 text-accent-indigo font-semibold uppercase">Free</span>
                </div>
                <div className="space-y-3">
                    <div>
                        <div className="flex justify-between text-xs mb-1">
                            <span className="text-text-muted">Agents</span>
                            <span className="text-text-primary font-mono">3 / 5</span>
                        </div>
                        <div className="h-1.5 bg-bg-elevated rounded-full overflow-hidden">
                            <div className="h-full bg-accent-indigo rounded-full" style={{ width: '60%' }} />
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between text-xs mb-1">
                            <span className="text-text-muted">Runs this month</span>
                            <span className="text-text-primary font-mono">142 / 500</span>
                        </div>
                        <div className="h-1.5 bg-bg-elevated rounded-full overflow-hidden">
                            <div className="h-full bg-accent-emerald rounded-full" style={{ width: '28%' }} />
                        </div>
                    </div>
                </div>
                <button className="w-full h-11 rounded-lg bg-accent-indigo hover:bg-accent-indigo/90 text-white text-sm font-semibold transition-all shadow-lg shadow-accent-indigo/20 active:scale-95">
                    Upgrade to Pro
                </button>
            </div>
        </div>
    )
}

function NotificationsTab() {
    const notifications = [
        { label: 'Agent run failed', desc: 'Get notified when an agent execution fails', default: true },
        { label: 'Credential requested', desc: 'Agent needs a missing credential', default: true },
        { label: 'Scheduled run complete', desc: 'Notification after each scheduled run', default: false },
        { label: 'Weekly summary', desc: 'Weekly email with agent performance stats', default: false },
    ]

    return (
        <div className="space-y-6">
            <h3 className="text-lg font-display font-bold text-text-primary">Notifications</h3>
            <div className="space-y-2">
                {notifications.map(n => (
                    <div key={n.label} className="surface-card p-4 flex items-center justify-between">
                        <div>
                            <h5 className="text-sm font-semibold text-text-primary">{n.label}</h5>
                            <p className="text-[11px] text-text-muted mt-0.5">{n.desc}</p>
                        </div>
                        <Switch defaultChecked={n.default} className="data-[state=checked]:bg-accent-indigo" />
                    </div>
                ))}
            </div>
        </div>
    )
}
