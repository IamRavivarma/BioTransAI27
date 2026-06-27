'use client'

import { motion } from 'motion/react'
import { Trophy } from 'lucide-react'

const awards = [
  {
    title: 'Chandra P. Sharma Award',
    eligibility: 'Distinguished lifetime contribution to biomaterials science.',
  },
  {
    title: 'MAHE Young Scientist Award',
    eligibility: 'Outstanding achievement by an early-career researcher.',
  },
  {
    title: 'Bajpai-Saha Student Award',
    eligibility: 'Best student research presentation at the conference.',
  },
  {
    title: 'Young Women Innovator Award',
    eligibility: 'Recognising women leaders driving innovation in science.',
  },
  {
    title: 'Oral / Poster Award',
    eligibility: 'Best oral and poster presentations across all tracks.',
  },
  {
    title: 'Best Thesis Award (UG-PG)',
    eligibility: 'Outstanding undergraduate or postgraduate thesis work.',
  },
]

export function Awards() {
  return (
    <section className="bg-white py-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">SBAOI Honours</p>
          <h2 className="text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
            Awards & Honours
          </h2>
          <p className="text-slate-500 mt-3 text-sm max-w-xl mx-auto">
            Recognising excellence and pioneering contributions across all stages of research.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {awards.map((award, i) => (
            <motion.div
              key={award.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="border border-slate-100 hover:border-amber-200 rounded-2xl p-6 flex flex-col gap-4 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center group-hover:bg-amber-100 transition-colors">
                <Trophy className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">{award.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{award.eligibility}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
