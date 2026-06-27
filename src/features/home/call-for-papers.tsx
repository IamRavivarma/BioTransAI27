'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { FileText, Download, CalendarDays } from 'lucide-react'

const deadlines = [
  { milestone: 'Abstract Submission', date: '30 September 2026' },
  { milestone: 'Full Paper Deadline', date: '31 October 2026' },
  { milestone: 'Acceptance Notification', date: '30 November 2026' },
  { milestone: 'Camera-Ready Deadline', date: '15 December 2026' },
]

export function CallForPapers() {
  return (
    <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 py-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-blue-200 mb-2">Open Submissions</p>
          <h2 className="text-3xl lg:text-4xl font-black text-white tracking-tight">
            Call for Papers
          </h2>
          <p className="text-blue-100 mt-3 text-sm max-w-xl mx-auto">
            Submit your original research across any of our six conference themes.
            All accepted papers will be considered for publication.
          </p>
        </motion.div>

        {/* Deadline cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {deadlines.map((d, i) => (
            <motion.div
              key={d.milestone}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 flex flex-col gap-3"
            >
              <CalendarDays className="w-5 h-5 text-blue-200" />
              <div>
                <p className="text-white/70 text-xs font-medium mb-1">{d.milestone}</p>
                <p className="text-white font-bold text-base">{d.date}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/login"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-blue-700 font-bold rounded-xl shadow-md hover:shadow-lg hover:bg-blue-50 transition-all active:scale-[0.98] text-sm"
          >
            <FileText className="w-4 h-4" />
            Submit Abstract
          </Link>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/40 text-white font-semibold rounded-xl hover:bg-white/10 transition-all active:scale-[0.98] text-sm"
          >
            <Download className="w-4 h-4" />
            Download Guidelines
          </a>
        </motion.div>
      </div>
    </section>
  )
}
