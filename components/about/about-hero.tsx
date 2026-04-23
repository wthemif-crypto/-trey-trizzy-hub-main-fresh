'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

interface AboutHeroProps {
  artistName: string
  shortBio: string
  heroImage?: string
}

export function AboutHero({ artistName, shortBio, heroImage }: AboutHeroProps) {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative -mt-14 min-h-[100svh] overflow-hidden md:mt-0">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={heroImage || '/images/trey-rooftop.jpeg'}
          alt={`${artistName} on rooftop with city skyline`}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Cinematic gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/40" />
      </div>

      {/* Content */}
      <div className="relative flex min-h-[100svh] flex-col items-center justify-end px-6 pb-20 pt-20 text-center md:pb-28 md:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          {/* Main headline */}
          <h1 className="font-serif text-4xl font-bold italic leading-tight tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-7xl">
            {artistName}.{' '}
            <span className="text-[var(--gold)]">Built from pressure, vision, and timing.</span>
          </h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80 md:text-xl"
          >
            {shortBio || 'An independent artist turning real life, pressure, growth, and instinct into records that leave a mark.'}
          </motion.p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs uppercase tracking-widest text-muted-foreground">Scroll</span>
            <div className="h-12 w-px bg-gradient-to-b from-[var(--gold)] to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
