'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'motion/react'
import { User, Mail, Lock, Eye, EyeOff, Check } from 'lucide-react'
import Toast from '@/components/ui/toast'
import type { ToastMessage } from '@/components/types'
import { authClient } from '@/lib/auth-client'

export default function SignupPage() {
  const router = useRouter()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [toasts, setToasts] = useState<ToastMessage[]>([])

  const [passwordStrength, setPasswordStrength] = useState(0)
  const [strengthText, setStrengthText] = useState('')
  const [strengthColor, setStrengthColor] = useState('bg-stone-200')

  const addToast = useCallback((message: string, type: 'success' | 'error' | 'info') => {
    const id = Math.random().toString(36).slice(2)
    setToasts((prev) => [...prev, { id, message, type }])
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  useEffect(() => {
    if (!password) {
      setPasswordStrength(0)
      setStrengthText('')
      setStrengthColor('bg-stone-200')
      return
    }
    let score = 0
    if (password.length >= 6) score++
    if (password.length >= 10) score++
    if (/[A-Z]/.test(password)) score++
    if (/[0-9]/.test(password)) score++
    if (/[^A-Za-z0-9]/.test(password)) score++
    setPasswordStrength(score)
    const map: Record<number, [string, string]> = {
      1: ['Weak', 'bg-rose-400'],
      2: ['Fair', 'bg-orange-400'],
      3: ['Good', 'bg-amber-400'],
    }
    const [text, color] = score >= 4 ? ['Strong', 'bg-emerald-500'] : (map[score] ?? ['', 'bg-stone-200'])
    setStrengthText(text)
    setStrengthColor(color)
  }, [password])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!username || !email || !password || !confirmPassword) {
      addToast('Please fill in all registration fields', 'error')
      return
    }
    if (username.length < 3) {
      addToast('Username must be at least 3 characters', 'error')
      return
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      addToast('Please enter a valid email address', 'error')
      return
    }
    if (password.length < 6) {
      addToast('Password must be at least 6 characters', 'error')
      return
    }
    if (password !== confirmPassword) {
      addToast('Passwords do not match', 'error')
      return
    }
    setIsLoading(true)
    const { error } = await authClient.signUp.email({ email, password, name: username })
    setIsLoading(false)

    if (error) {
      addToast(error.message ?? 'Could not create account', 'error')
      return
    }

    addToast('Account created successfully!', 'success')
    router.push('/')
    router.refresh()
  }

  const handleGoogleSignUp = () => {
    authClient.signIn.social({ provider: 'google', callbackURL: '/' })
  }

  const matchBorder = !confirmPassword
    ? 'border-stone-200 focus:ring-blue-500'
    : password === confirmPassword
      ? 'border-emerald-300 focus:ring-emerald-400'
      : 'border-rose-300 focus:ring-rose-400'

  return (
    <div className="flex flex-1 items-center justify-center bg-stone-50 py-16 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 sm:p-10">
        <div className="text-center mb-6">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-bold tracking-tight text-stone-800"
          >
            Create Account
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-stone-500 text-sm mt-1.5"
          >
            Join us and experience a warm, modern journey
          </motion.p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }}>
            <label htmlFor="username" className="block text-xs font-semibold text-stone-600 uppercase tracking-wider mb-1 ml-1">
              Username
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400 group-focus-within:text-blue-500 transition-colors">
                <User className="w-5 h-5" />
              </div>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="John"
                className="w-full pl-11 pr-4 py-2.5 bg-white/70 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white shadow-sm transition-all text-stone-800 placeholder-stone-400"
              />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
            <label htmlFor="email" className="block text-xs font-semibold text-stone-600 uppercase tracking-wider mb-1 ml-1">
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
                placeholder="john@example.com"
                className="w-full pl-11 pr-4 py-2.5 bg-white/70 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white shadow-sm transition-all text-stone-800 placeholder-stone-400"
              />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 }}>
            <div className="flex justify-between items-center mb-1 ml-1">
              <label htmlFor="password" className="block text-xs font-semibold text-stone-600 uppercase tracking-wider">
                Password
              </label>
              {strengthText && (
                <span className={`text-[11px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                  passwordStrength >= 4 ? 'text-emerald-700 bg-emerald-50' :
                  passwordStrength === 3 ? 'text-blue-700 bg-blue-50' :
                  passwordStrength === 2 ? 'text-orange-700 bg-orange-50' : 'text-rose-700 bg-rose-50'
                }`}>
                  {strengthText}
                </span>
              )}
            </div>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400 group-focus-within:text-blue-500 transition-colors">
                <Lock className="w-5 h-5" />
              </div>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-11 pr-11 py-2.5 bg-white/70 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white shadow-sm transition-all text-stone-800 placeholder-stone-400"
              />
              <button
                type="button"
                tabIndex={-1}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-stone-400 hover:text-stone-600 transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {password && (
              <div className="mt-2 space-y-1">
                <div className="flex gap-1 h-1.5">
                  {[1, 2, 3, 4].map((step) => (
                    <div
                      key={step}
                      className={`flex-1 rounded-full transition-all duration-300 ${passwordStrength >= step ? strengthColor : 'bg-stone-100'}`}
                    />
                  ))}
                </div>
                <p className="text-[10px] text-stone-400 ml-0.5">Use 6+ characters with a mix of letters, numbers & symbols.</p>
              </div>
            )}
          </motion.div>

          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
            <label htmlFor="confirm" className="block text-xs font-semibold text-stone-600 uppercase tracking-wider mb-1 ml-1">
              Confirm Password
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400 group-focus-within:text-blue-500 transition-colors">
                <Lock className="w-5 h-5" />
              </div>
              <input
                id="confirm"
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className={`w-full pl-11 pr-11 py-2.5 bg-white/70 border rounded-xl focus:outline-none focus:ring-2 focus:border-transparent shadow-sm transition-all text-stone-800 placeholder-stone-400 ${matchBorder}`}
              />
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none">
                {confirmPassword && password === confirmPassword && <Check className="w-5 h-5 text-emerald-500" />}
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-blue-600 to-slate-900 hover:from-blue-700 hover:to-black text-white font-semibold rounded-xl shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 active:scale-[0.98] transition-all disabled:opacity-80 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                'Create Account'
              )}
            </button>
          </motion.div>
        </form>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.48 }} className="mt-5">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-stone-200" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-2 text-stone-400 uppercase tracking-wider">Or continue with</span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleGoogleSignUp}
            className="mt-4 w-full flex items-center justify-center gap-2 py-3 px-4 border border-stone-200 rounded-xl text-stone-700 font-semibold text-sm bg-white hover:bg-stone-50 shadow-sm active:scale-[0.98] transition-all"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Sign up with Google
          </button>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-6 text-center">
          <p className="text-sm text-stone-500">
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => router.push('/login')}
              className="font-semibold text-blue-600 hover:text-blue-700 focus:outline-none transition-colors"
            >
              Log in
            </button>
          </p>
        </motion.div>
      </div>

      <Toast toasts={toasts} onClose={removeToast} />
    </div>
  )
}
