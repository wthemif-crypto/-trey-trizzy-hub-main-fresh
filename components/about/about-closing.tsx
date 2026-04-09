'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function AboutClosing() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative px-6 py-24 md:py-40" ref={ref}>
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -z-10 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-[var(--gold)] opacity-[0.04] blur-[150px]" />

      <div className="mx-auto max-w-3xl text-center">
        {/* Closing statement */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-2xl font-bold italic leading-relaxed text-foreground md:text-3xl lg:text-4xl"
        >
          For the ones still becoming, still building, still believing—
          <span className="text-[var(--gold)]">welcome.</span>
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <Link
            href="/"
            className="group inline-flex items-center gap-3 rounded-full border border-[var(--gold)]/30 bg-[var(--gold)]/10 px-8 py-4 font-medium transition-all duration-300 hover:border-[var(--gold)]/50 hover:bg-[var(--gold)]/20"
          >
            <span>Explore the World of Trey Trizzy</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
