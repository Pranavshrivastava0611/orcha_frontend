'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Loader2, Zap, Eye, EyeOff } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { toast } from 'sonner'

export default function SignupPage() {
    const router = useRouter()
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        const { error } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { name } },
        })
        if (error) {
            toast.error(error.message)
            setLoading(false)
        } else {
            toast.success('Account created! Check your email for confirmation.')
            router.push('/home')
        }
    }

    const handleOAuth = async (provider: 'google' | 'github') => {
        await supabase.auth.signInWithOAuth({
            provider,
            options: { redirectTo: `${window.location.origin}/home` },
        })
    }

    return (
        <div className="min-h-screen bg-bg-primary flex items-center justify-center p-4 gradient-mesh overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="w-full max-w-[400px] relative z-10"
            >
                {/* Logo */}
                <div className="flex items-center justify-center gap-2.5 mb-8">
                    <div className="w-10 h-10 rounded-xl bg-accent-indigo flex items-center justify-center shadow-lg shadow-accent-indigo/25">
                        <Zap size={20} className="text-white" />
                    </div>
                    <span className="text-text-primary font-display font-bold text-xl tracking-tight">Orcha</span>
                </div>

                {/* Card */}
                <div className="surface-card p-8">
                    <h1 className="text-xl font-display font-bold text-text-primary text-center mb-1">Create your account</h1>
                    <p className="text-sm text-text-muted text-center mb-8">Start building agents in minutes</p>

                    {/* OAuth */}
                    <div className="space-y-2.5 mb-6">
                        <button
                            onClick={() => handleOAuth('google')}
                            className="w-full flex items-center justify-center gap-2.5 h-11 rounded-lg border border-border-primary bg-bg-elevated hover:bg-bg-hover text-sm font-medium text-text-primary transition-all active:scale-[0.98]"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                            Continue with Google
                        </button>
                        <button
                            onClick={() => handleOAuth('github')}
                            className="w-full flex items-center justify-center gap-2.5 h-11 rounded-lg border border-border-primary bg-bg-elevated hover:bg-bg-hover text-sm font-medium text-text-primary transition-all active:scale-[0.98]"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                            Continue with GitHub
                        </button>
                    </div>

                    {/* Divider */}
                    <div className="flex items-center gap-3 mb-6">
                        <div className="flex-1 h-px bg-border-primary" />
                        <span className="text-[11px] text-text-disabled font-medium uppercase tracking-widest">or</span>
                        <div className="flex-1 h-px bg-border-primary" />
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSignup} className="space-y-4">
                        <div>
                            <label className="label-xs mb-1.5 block">Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Your name"
                                className="w-full h-11 px-3.5 rounded-lg bg-bg-elevated border border-border-primary text-sm text-text-primary placeholder:text-text-disabled focus:outline-none focus:border-accent-indigo/50 transition-colors"
                            />
                        </div>
                        <div>
                            <label className="label-xs mb-1.5 block">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@company.com"
                                required
                                className="w-full h-11 px-3.5 rounded-lg bg-bg-elevated border border-border-primary text-sm text-text-primary placeholder:text-text-disabled focus:outline-none focus:border-accent-indigo/50 transition-colors"
                            />
                        </div>
                        <div>
                            <label className="label-xs mb-1.5 block">Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Min 6 characters"
                                    required
                                    minLength={6}
                                    className="w-full h-11 px-3.5 pr-10 rounded-lg bg-bg-elevated border border-border-primary text-sm text-text-primary placeholder:text-text-disabled focus:outline-none focus:border-accent-indigo/50 transition-colors"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-disabled hover:text-text-muted transition-colors"
                                >
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full h-11 rounded-lg bg-accent-indigo hover:bg-accent-indigo/90 text-white text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] shadow-lg shadow-accent-indigo/20"
                        >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : 'Create Account'}
                        </button>
                    </form>
                </div>

                {/* Footer link */}
                <p className="text-center text-sm text-text-muted mt-6">
                    Already have an account?{' '}
                    <Link href="/login" className="text-accent-indigo hover:text-accent-indigo/80 font-medium transition-colors">
                        Sign in
                    </Link>
                </p>
            </motion.div>
        </div>
    )
}
