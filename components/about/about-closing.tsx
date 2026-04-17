'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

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
          For the ones still becoming, still building, still believing,
          <span className="text-[var(--gold)]"> welcome.</span>
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted-foreground/80"
        >
          If the story resonates, the next move should feel obvious: step into the current era,
          hear the music, and get closer to the rollout while it is still building.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button
            asChild
            size="lg"
            className="group rounded-full bg-foreground px-8 text-background transition-all duration-300 hover:scale-[1.02] hover:shadow-lg-dark"
          >
            <Link href="/fan-access">
              Join Fan Access
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full px-8">
            <Link href="/latest">See the current rollout</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
