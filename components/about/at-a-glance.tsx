'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { User, Music, Heart } from 'lucide-react'

const cards = [
  {
    icon: User,
    title: 'Who I Am',
    description: 'Independent artist. Vision-driven creative. Storyteller. Risk-taker. Someone turning real life into timeless records.',
  },
  {
    icon: Music,
    title: 'What I Make',
    description: 'Music with feeling, edge, soul, confidence, honesty, and replay value. Songs that sound good, but also mean something.',
  },
  {
    icon: Heart,
    title: 'Why It Matters',
    description: "Because people don't just connect to perfection. They connect to truth. And I want everything I create to feel true.",
  },
]

export function AtAGlance() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="px-6 py-20 md:py-32" ref={ref}>
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center"
        >
          <span className="text-sm uppercase tracking-[0.2em] text-[var(--gold)]">Overview</span>
          <h2 className="mt-4 font-serif text-3xl font-bold italic md:text-4xl">At a Glance</h2>
        </motion.div>

        {/* Cards grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/30 p-8 backdrop-blur-sm transition-all duration-500 hover:border-[var(--gold)]/30 hover:bg-card/50"
            >
              {/* Subtle glow on hover */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[var(--gold)]/0 to-[var(--gold)]/0 transition-all duration-500 group-hover:from-[var(--gold)]/5 group-hover:to-transparent" />
              
              {/* Icon */}
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--gold)]/10">
                <card.icon className="h-6 w-6 text-[var(--gold)]" />
              </div>

              {/* Content */}
              <h3 className="mb-3 font-serif text-xl font-bold italic">{card.title}</h3>
              <p className="text-base leading-relaxed text-muted-foreground">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
