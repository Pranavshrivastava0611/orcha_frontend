'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card'
import { Chrome, Eye, EyeOff, Loader2 } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { api } from '@/lib/api'

const formSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(8, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
})

export function SignupForm() {
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [googleLoading, setGoogleLoading] = useState(false)
    const router = useRouter()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
        },
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setLoading(true)
        try {
            const { data, error } = await supabase.auth.signUp({
                email: values.email,
                password: values.password,
                options: {
                    data: {
                        name: values.name,
                    },
                },
            })

            if (error) throw error

            if (data.user) {
                // Call backend to sync user
                try {
                    await api.post('/users', {
                        id: data.user.id,
                        email: data.user.email,
                        name: values.name,
                    })
                } catch (syncError) {
                    console.error('Failed to sync user to backend', syncError)
                    // Don't block redirect if sync fails (middleware/webhook should handle it too)
                }
            }

            toast.success('Successfully signed up! Use your credentials to log in.')
            router.push('/login')
        } catch (error: any) {
            toast.error(error.message || 'Failed to sign up')
        } finally {
            setLoading(false)
        }
    }

    const handleGoogleLogin = async () => {
        setGoogleLoading(true)
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`,
                },
            })
            if (error) throw error
        } catch (error: any) {
            toast.error(error.message || 'Failed to initialize Google signup')
            setGoogleLoading(false)
        }
    }

    return (
        <Card className="w-full max-w-md bg-[#1a1a2e] border-[#2a2a4a] text-white">
            <CardHeader className="space-y-1 text-center">
                <div className="flex justify-center mb-6">
                    <Link href="/" className="inline-block">
                        <span className="text-3xl font-bold tracking-tight">
                            Agent<span className="text-indigo-400">OS</span>
                        </span>
                    </Link>
                </div>
                <h2 className="text-2xl font-bold tracking-tight">Create your account</h2>
                <p className="text-gray-400 text-sm">Start building AI agents for free</p>
            </CardHeader>
            <CardContent className="space-y-4">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }: { field: any }) => (
                                <FormItem>
                                    <FormLabel>Full name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="John Doe" {...field} className="bg-[#0f0f1a] border-[#2a2a4a] focus:border-indigo-500" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }: { field: any }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input placeholder="name@example.com" {...field} className="bg-[#0f0f1a] border-[#2a2a4a] focus:border-indigo-500" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }: { field: any }) => (
                                <FormItem>
                                    <FormLabel>Password</FormLabel>
                                    <FormControl>
                                        <div className="relative">
                                            <Input
                                                type={showPassword ? 'text' : 'password'}
                                                {...field}
                                                className="bg-[#0f0f1a] border-[#2a2a4a] focus:border-indigo-500 pr-10"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                                            >
                                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                            </button>
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="confirmPassword"
                            render={({ field }: { field: any }) => (
                                <FormItem>
                                    <FormLabel>Confirm password</FormLabel>
                                    <FormControl>
                                        <Input
                                            type={showPassword ? 'text' : 'password'}
                                            {...field}
                                            className="bg-[#0f0f1a] border-[#2a2a4a] focus:border-indigo-500"
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold h-11" disabled={loading}>
                            {loading ? <Loader2 className="animate-spin" /> : 'Get started'}
                        </Button>
                    </form>
                </Form>

                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-[#2a2a4a]" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-[#1a1a2e] px-2 text-gray-400">Or continue with</span>
                    </div>
                </div>

                <Button
                    variant="outline"
                    className="w-full border-[#2a2a4a] bg-transparent hover:bg-white/5 text-gray-300 h-11 transition-all"
                    onClick={handleGoogleLogin}
                    disabled={googleLoading}
                >
                    {googleLoading ? <Loader2 className="animate-spin mr-2" /> : <Chrome className="mr-2" size={18} />}
                    Google
                </Button>
            </CardContent>
            <CardFooter className="flex flex-wrap justify-center gap-1 text-sm text-gray-400 pt-2 pb-8">
                Already have an account?{' '}
                <Link href="/login" className="text-indigo-400 hover:text-indigo-300 font-medium">
                    Sign in
                </Link>
            </CardFooter>
        </Card>
    )
}
