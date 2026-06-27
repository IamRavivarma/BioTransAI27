'use client'

import Image from 'next/image'

const institutes = [
  { src: '/gallery/unom.jpeg', name: 'University of Madras' },
  { src: '/gallery/barathiyar univ.jpeg', name: 'Bharathiar University' },
  { src: '/gallery/stermi.jpeg', name: 'Stermi India' },
  { src: '/gallery/sboai.jpeg', name: 'SBAOI Society' },
  { src: '/gallery/unom-guindy.jpeg', name: 'Guindy Campus' },
  { src: '/gallery/sboai-2.jpeg', name: 'SBAOI Foundation' },
]

export function Institutes() {
  return (
    <section className="bg-slate-50 border-y border-slate-200 py-10 overflow-hidden">
      <p className="text-center text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-8">
        Jointly Organized &amp; Endorsed by Leading Institutes
      </p>

      <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div
          className="flex items-center gap-30"
          style={{ animation: 'marquee 22s linear infinite' }}
        >
          {[...institutes, ...institutes].map((inst, i) => (
            <div key={i} className="flex items-center gap-3 shrink-0">
              <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-slate-200 border border-slate-300 shrink-0 shadow-sm">
                <Image
                  src={inst.src}
                  alt={inst.name}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <span className="text-sm font-semibold text-slate-600 whitespace-nowrap">
                {inst.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}
