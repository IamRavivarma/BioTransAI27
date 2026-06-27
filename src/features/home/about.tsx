'use client'

import { motion } from 'motion/react'
import { Clock, MapPin, Users, Building2 } from 'lucide-react'

const stats = [
  { icon: Clock, value: '4 Days', label: 'Jan 6–9, 2027' },
  { icon: MapPin, value: 'Chennai', label: 'University of Madras' },
  { icon: Building2, value: 'SBAOI', label: 'Organised by' },
  { icon: Users, value: 'International', label: 'Participants' },
]

export function About() {
  return (
    <section className="bg-white py-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-5"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">Who We Are</p>
              <h2 className="text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
                About the Conference
              </h2>
            </div>
            <p className="text-slate-600 leading-relaxed">
              BioTrans-AI 2027 is the premier international conference dedicated to advancing
              next-generation biomaterials through the convergence of Artificial Intelligence,
              tissue engineering, and translational medicine.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Organised by the Society for Biomaterials and Artificial Organs, India (SBAOI),
              the conference brings together leading researchers, clinicians, and industry pioneers
              from across the world to present groundbreaking discoveries and foster collaboration
              in clinical implant technologies.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Hosted at the iconic Guindy Campus of the University of Madras — one of India&apos;s
              oldest and most prestigious academic institutions — BioTrans-AI 2027 offers a unique
              setting where heritage meets cutting-edge science.
            </p>
          </motion.div>

          {/* Right: stat cards */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.value}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex flex-col gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-xl font-black text-slate-900">{stat.value}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
