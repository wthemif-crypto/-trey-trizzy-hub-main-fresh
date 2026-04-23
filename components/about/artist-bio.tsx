'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'

const storyParagraphs = [
  'Trey Trizzy is a Memphis independent artist creating Trap R&B, Utility Music™, and The Human Standard™.',
  "I make records for people who feel everything and still keep moving.",
  'Before the visuals, before Oh My, before The Consultation started taking shape, there was just instinct. A voice. A vision. The need to turn real life into something undeniable.',
  "Nothing about the journey has been easy. The sound, the confidence, the identity, the timing. All of it had to be earned through pressure, rejection, growth, and faith.",
  'That is part of the story.',
  "I create from a real place. Sometimes that sounds like raw R&B. Sometimes it feels intimate, heavy, spiritual, sharp, or victorious. Whatever shape it takes, it has to feel true.",
  "What drives me is transformation. I know what it feels like to be underestimated while carrying a bigger vision than people can see. Every release is proof that the beginning does not decide the ending.",
  "I'm still becoming. That matters to me.",
  "I'm an artist, but I'm also building a world. The music, the visuals, the storytelling, the energy around every era. I want people to feel that they are stepping into something alive.",
  "If you've ever felt ahead of your moment, you'll understand the language.",
  "If you've ever known you were meant for more before the proof arrived, you're already part of it.",
  'This is where fans stay close to the records, the visuals, the movement, and what comes next.',
  "I'm not here by chance.",
  'I\'m building something real. This is only the beginning.',
]

interface ArtistBioProps {
  bio?: string
  imageSrc?: string
}

export function ArtistBio({ bio, imageSrc }: ArtistBioProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const paragraphs = bio
    ? bio.split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter(Boolean)
    : storyParagraphs

  return (
    <section className="relative px-6 py-20 md:py-32">
      <div className="absolute left-1/4 top-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-[var(--gold)] opacity-[0.03] blur-[120px]" />

      <div className="mx-auto max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center"
        >
          <span className="text-sm uppercase tracking-[0.2em] text-[var(--gold)]">The Story</span>
          <h2 className="mt-4 font-serif text-3xl font-bold italic md:text-4xl">
            The artist behind the moment
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-16 aspect-[16/9] overflow-hidden rounded-2xl"
        >
          <Image
            src={imageSrc || '/images/trey-studio.jpeg'}
            alt="Trey Trizzy in the studio"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 896px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
        </motion.div>

        <div className="space-y-8">
          {paragraphs.map((paragraph, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className={`text-lg leading-relaxed ${
                i === 3 || i === 11 || i === 12
                  ? 'font-serif text-xl font-medium italic text-foreground md:text-2xl'
                  : 'text-foreground/80'
              }`}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative my-20 border-l-2 border-[var(--gold)] py-4 pl-8"
        >
          <p className="font-serif text-2xl font-bold italic leading-relaxed text-foreground md:text-3xl">
            {'"I am not here by chance. I am building something real."'}
          </p>
        </motion.blockquote>
      </div>
    </section>
  )
}
