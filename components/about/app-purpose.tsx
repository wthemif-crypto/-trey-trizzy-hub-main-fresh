'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { Play, Camera, Bell, Lock, Film } from 'lucide-react'

const features = [
  { icon: Play, label: 'Music' },
  { icon: Film, label: 'Videos' },
  { icon: Bell, label: 'Updates' },
  { icon: Lock, label: 'Exclusive Content' },
  { icon: Camera, label: 'Behind the Scenes' },
]

export function AppPurpose() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative px-6 py-20 md:py-32" ref={ref}>
      {/* Background image with overlay */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/trey-cityscape.jpeg"
          alt="Trey Trizzy cityscape"
          fill
          className="object-cover opacity-20"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      </div>

      <div className="mx-auto max-w-4xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center"
        >
          <span className="text-sm uppercase tracking-[0.2em] text-[var(--gold)]">The Platform</span>
          <h2 className="mt-4 font-serif text-3xl font-bold italic md:text-4xl">Why This App Exists</h2>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-16 max-w-2xl text-center text-lg leading-relaxed text-foreground/80"
        >
          This is the home for all things Trey Trizzy. New music, visuals, releases, updates, behind-the-scenes moments, and the story still being written.
        </motion.p>

        {/* Feature icons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap justify-center gap-4 md:gap-6"
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-border/30 bg-card/20 px-6 py-5 backdrop-blur-sm transition-all duration-300 hover:border-[var(--gold)]/30 hover:bg-card/40"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--gold)]/10 transition-all duration-300 group-hover:bg-[var(--gold)]/20">
                <feature.icon className="h-5 w-5 text-[var(--gold)]" />
              </div>
              <span className="text-sm font-medium text-foreground/80">{feature.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
