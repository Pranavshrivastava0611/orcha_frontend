'use client'

import { SignupForm } from '@/components/auth/SignupForm'
import { motion } from 'framer-motion'

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-[#0f0f1a] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-0 right-[-5%] w-1/3 h-1/3 bg-indigo-500/10 blur-[100px] rounded-full" />
      <div className="absolute bottom-[-5%] left-[-5%] w-1/2 h-1/2 bg-violet-600/5 blur-[120px] rounded-full" />
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className="w-full max-w-md relative z-10">
        <SignupForm />
      </motion.div>
    </div>
  )
}
