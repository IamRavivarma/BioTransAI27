'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { Calendar, MapPin, Award, ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
  { src: '/gallery/univ-images.jpeg', caption: 'University of Madras Heritage Gate' },
  { src: '/gallery/univ-images1.jpeg', caption: 'Guindy Campus Main Hall' },
  { src: '/gallery/univ-images2.jpeg', caption: 'BioTrans-AI 2027 Venue' },
  { src: '/gallery/univ-images3.jpeg', caption: 'Research Exhibition Area' },
  { src: '/gallery/univ-images4.jpeg', caption: 'International Delegates Hall' },
  { src: '/gallery/univ-images5.jpeg', caption: 'Award Ceremony Stage' },
]

export function Hero() {
  const [current, setCurrent] = useState(0)
  const [imgError, setImgError] = useState<Record<number, boolean>>({})

  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), [])
  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length)

  useEffect(() => {
    const id = setInterval(next, 4000)
    return () => clearInterval(id)
  }, [next])

  const slide = slides[current]

  return (
    <section className="relative overflow-hidden">
      {/* Background image */}
      <Image
        src="/gallery/univ-images1.jpeg"
        alt="Background"
        fill
        sizes="100vw"
        className="object-cover"
        priority
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left: Text */}
          <div className="space-y-6">

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl lg:text-6xl font-black tracking-tight leading-none"
            >
              <span className="text-white">BioTrans-AI </span>
              <span className="text-blue-400">2027</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="border-l-4 border-blue-400 pl-4 text-sm font-bold uppercase tracking-wider text-blue-200"
            >
              Engineering the Future Implants Through AI Innovation
            </motion.p>

            {/* Description */}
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

            {/* Date badge */}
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

            {/* Meta items */}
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

            {/* CTA */}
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

          {/* Right: Image Slider */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-slate-800 aspect-[4/3]">

              {/* Prev / Next buttons */}
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors backdrop-blur-sm"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors backdrop-blur-sm"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* All images rendered — CSS opacity controls which is visible */}
              {slides.map((s, i) =>
                !imgError[i] ? (
                  <Image
                    key={i}
                    src={s.src}
                    alt={s.caption}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className={`object-cover transition-opacity duration-500 ${i === current ? 'opacity-100' : 'opacity-0'}`}
                    onError={() => setImgError((prev) => ({ ...prev, [i]: true }))}
                    priority={i === 0}
                  />
                ) : null
              )}

              {imgError[current] && (
                <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
                  <span className="text-2xl font-black text-slate-400 tracking-tight">BioTrans-AI 2027</span>
                </div>
              )}

              {/* Bottom overlay */}
              <div className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black/80 to-transparent px-4 pt-8 pb-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-blue-400 mb-1">
                  Exhibit {current + 1} of {slides.length}
                </p>
                <p className="text-sm font-bold text-white">{slide.caption}</p>

                {/* Dot nav */}
                <div className="flex items-center gap-1.5 mt-3">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrent(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === current ? 'w-6 bg-blue-400' : 'w-1.5 bg-white/40 hover:bg-white/60'
                      }`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
