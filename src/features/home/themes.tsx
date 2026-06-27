'use client'

import { motion } from 'motion/react'
import { Brain, Layers, Pill, Settings2, HeartPulse, FlaskConical } from 'lucide-react'

const themes = [
  {
    icon: Brain,
    title: 'AI in Biomaterials',
    description: 'Machine learning models for material property prediction and design optimisation.',
  },
  {
    icon: Layers,
    title: 'Tissue Engineering',
    description: 'Scaffold design, cell-material interactions, and 3D bioprinting advances.',
  },
  {
    icon: Pill,
    title: 'Drug Delivery Systems',
    description: 'Nano-carriers, controlled release, and targeted therapeutic delivery.',
  },
  {
    icon: Settings2,
    title: 'Implant Design & Innovation',
    description: 'Smart implants, surface modification, and osseointegration strategies.',
  },
  {
    icon: HeartPulse,
    title: 'Regenerative Medicine',
    description: 'Stem cell therapies, bioreactors, and organ-on-chip platforms.',
  },
  {
    icon: FlaskConical,
    title: 'Translational Research',
    description: 'Bridging laboratory discoveries to clinical trials and patient outcomes.',
  },
]

export function Themes() {
  return (
    <section className="bg-slate-900 py-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2">Research Areas</p>
          <h2 className="text-3xl lg:text-4xl font-black text-white tracking-tight">
            Conference Themes
          </h2>
          <p className="text-slate-400 mt-3 text-sm max-w-xl mx-auto">
            Six interdisciplinary tracks spanning the full spectrum of biomaterials and AI research.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {themes.map((theme, i) => (
            <motion.div
              key={theme.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group bg-slate-800 border border-slate-700 hover:border-blue-500 rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-900/30"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center group-hover:bg-blue-600/20 transition-colors">
                <theme.icon className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base mb-1">{theme.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{theme.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
