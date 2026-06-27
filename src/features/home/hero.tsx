'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { Calendar, MapPin, Award } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Image
        src="/gallery/univ-images1.jpeg"
        alt="Background"
        fill
        sizes="100vw"
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col items-center text-center space-y-6 max-w-3xl mx-auto">

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl lg:text-6xl font-black tracking-tight leading-none"
          >
            <span className="text-white">BioTrans-AI </span>
            <span className="text-blue-400">2027</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="border-l-4 border-blue-400 pl-4 text-sm font-bold uppercase tracking-wider text-blue-200 text-left"
          >
            Engineering the Future Implants Through AI Innovation
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-slate-300 leading-relaxed text-sm max-w-md"
          >
            International Conference on Next-Generation Biomaterials: Converging AI, Innovation,
            Tissue Engineering, and Translational Research for Clinical Implant Technologies.
            Convened at the iconic, historical Guindy Campus of the University of Madras.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-400/60 text-blue-300 text-xs font-bold uppercase tracking-widest bg-blue-900/40 backdrop-blur-sm">
              <Calendar className="w-3.5 h-3.5" />
              January 6–9, 2027 · Chennai, India
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-white">Guindy Campus</p>
                <p className="text-xs text-slate-400">University of Madras, Chennai, IN</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Award className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-white">SBAOI Invitations</p>
                <p className="text-xs text-slate-400">Honoring Pioneer Research</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-blue-600 to-slate-800 hover:from-blue-700 hover:to-black text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all active:scale-[0.98] text-sm"
            >
              <Calendar className="w-4 h-4" />
              Register Now
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
