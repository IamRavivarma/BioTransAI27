'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'motion/react'
import { Mail, ArrowLeft, ArrowRight, ShieldAlert, CheckCircle, RefreshCw } from 'lucide-react'
import Toast from '@/components/ui/toast'
import type { ToastMessage } from '@/components/types'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSent, setIsSent] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [toasts, setToasts] = useState<ToastMessage[]>([])

  const addToast = useCallback((message: string, type: 'success' | 'error' | 'info') => {
    const id = Math.random().toString(36).slice(2)
    setToasts((prev) => [...prev, { id, message, type }])
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  useEffect(() => {
    if (countdown <= 0) return
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [countdown])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) {
      addToast('Please enter your email address', 'error')
      return
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      addToast('Please enter a valid email address', 'error')
      return
    }
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setIsSent(true)
      setCountdown(60)
      addToast('Recovery instructions sent to your email!', 'success')
    }, 1500)
  }

  const handleResend = () => {
    if (countdown > 0) return
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setCountdown(60)
      addToast('A new recovery link has been sent!', 'success')
    }, 1000)
  }

  return (
    <div className="flex flex-1 items-center justify-center bg-stone-50 py-16 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 sm:p-10">
        <AnimatePresence mode="wait">
          {!isSent ? (
            <motion.div
              key="request"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 mb-4 shadow-inner"
                >
                  <ShieldAlert className="w-6 h-6 animate-bounce" />
                </motion.div>
                <h2 className="text-3xl font-bold tracking-tight text-stone-800">Reset Password</h2>
                <p className="text-stone-500 text-sm mt-2 px-4 leading-relaxed">
                  Enter your registered email address and we&apos;ll send you instructions to reset your password.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-stone-600 uppercase tracking-wider mb-1.5 ml-1">
                    Email Address
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400 group-focus-within:text-blue-500 transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-11 pr-4 py-3 bg-white/70 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white shadow-sm transition-all text-stone-800 placeholder-stone-400"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-gradient-to-r from-blue-600 to-slate-900 hover:from-blue-700 hover:to-black text-white font-semibold rounded-xl shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 active:scale-[0.98] transition-all disabled:opacity-80 disabled:cursor-not-allowed group"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Send Reset Link</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-8 text-center">
                <button
                  onClick={() => router.push('/login')}
                  className="text-sm font-semibold text-stone-500 hover:text-blue-600 focus:outline-none transition-colors inline-flex items-center gap-1.5 group"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                  Return to Login
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.15, type: 'spring', stiffness: 200, damping: 15 }}
                className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mb-6"
              >
                <CheckCircle className="w-10 h-10" />
              </motion.div>
              <h2 className="text-2xl font-bold tracking-tight text-stone-800">Check Your Inbox</h2>
              <p className="text-stone-500 text-sm mt-3 px-2 leading-relaxed">
                We dispatched a recovery link to{' '}
                <span className="font-semibold text-stone-700">{email}</span>.
              </p>

              <div className="mt-8 p-4 bg-blue-50/50 border border-blue-100 rounded-xl max-w-xs mx-auto">
                <p className="text-xs text-blue-800 leading-relaxed font-medium">
                  Didn&apos;t receive it? Check your spam folder or request a new link below.
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <button
                  onClick={handleResend}
                  disabled={countdown > 0 || isLoading}
                  className={`w-full flex items-center justify-center gap-2 py-3 px-4 border border-stone-200 rounded-xl text-stone-700 font-semibold text-sm transition-all shadow-sm ${
                    countdown > 0 ? 'bg-stone-50 text-stone-400 cursor-not-allowed' : 'bg-white hover:bg-stone-50 active:scale-[0.98]'
                  }`}
                >
                  <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                  {countdown > 0 ? `Resend Link (${countdown}s)` : 'Resend Reset Link'}
                </button>

                <button
                  onClick={() => router.push('/login')}
                  className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-slate-900 hover:from-blue-700 hover:to-black text-white font-semibold rounded-xl text-sm transition-all shadow-md active:scale-[0.98]"
                >
                  Back to Login
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Toast toasts={toasts} onClose={removeToast} />
    </div>
  )
}
