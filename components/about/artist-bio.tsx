'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'

const storyParagraphs = [
  "I'm Trey Trizzy. I'm not just here to make songs. I'm here to make people feel seen.",
  "Everything about me started with expression. Before the polish, before the visuals, before the rollout ideas, there was just me, a voice, a vision, and a need to turn what I felt into something real. Music became the place where I could tell the truth, even when I didn't have the words in everyday life.",
  "My journey has never been about taking the easy route. I've had to build my sound, my identity, and my confidence through trial, rejection, growth, and faith in what I know I'm meant to do. I've had moments where things clicked, moments where I went viral, moments where I felt overlooked, and moments where I had to remind myself that being chosen by the world means nothing if you haven't chosen yourself first.",
  "That's a big part of who I am.",
  "I create from a real place. Sometimes that looks like raw R&B. Sometimes it sounds vulnerable. Sometimes it feels sexy, spiritual, gritty, emotional, or victorious. But whatever lane I step into, it still has to feel like me. I never want to sound manufactured. I want the music to hit like a conversation you didn't know you needed.",
  "A lot of what drives me is transformation. I know what it feels like to be underestimated. I know what it feels like to carry a big dream while still fighting through real life. I know what it feels like to want more for yourself, even when the road there looks unclear. That's why this is deeper than entertainment for me. Every release, every visual, every idea, every risk is part of proving that your story does not have to stay small just because your beginning was.",
  "What I want people to see when they find me is this: I'm still becoming, and that's the beautiful part.",
  "I'm an artist, but I'm also a builder. I care about the full experience. The music, the visuals, the storytelling, the world around the songs, the way people connect to what I create. I want my fans to feel like they're part of something alive. Not just watching from the outside, but growing with me in real time.",
  "If you've ever felt overlooked, different, too deep, too ambitious, too emotional, too creative, or too ahead of your time, you'll probably understand me.",
  "And if you've ever believed you were meant for more, even before you had proof, then you're already speaking my language.",
  "This app is where fans can keep up with all things Trey Trizzy. The music. The journey. The visuals. The releases. The moments behind the moments. Not just who I am now, but where I'm headed next.",
  "I'm not here by accident.",
  "I'm building something real. And this is only the beginning.",
]

export function ArtistBio() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative px-6 py-20 md:py-32">
      {/* Ambient glow */}
      <div className="absolute left-1/4 top-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-[var(--gold)] opacity-[0.03] blur-[120px]" />
      
      <div className="mx-auto max-w-4xl">
        {/* Section title */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center"
        >
          <span className="text-sm uppercase tracking-[0.2em] text-[var(--gold)]">The Story</span>
          <h2 className="mt-4 font-serif text-3xl font-bold italic md:text-4xl">The Journey</h2>
        </motion.div>

        {/* Feature image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-16 aspect-[16/9] overflow-hidden rounded-2xl"
        >
          <Image
            src="/images/trey-studio.jpeg"
            alt="Trey Trizzy in the studio"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 896px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
        </motion.div>

        {/* Story paragraphs */}
        <div className="space-y-8">
          {storyParagraphs.map((paragraph, i) => (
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

        {/* Pull quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative my-20 border-l-2 border-[var(--gold)] py-4 pl-8"
        >
          <p className="font-serif text-2xl font-bold italic leading-relaxed text-foreground md:text-3xl">
            {"\"I'm not here by accident. I'm building something real.\""}
          </p>
        </motion.blockquote>
      </div>
    </section>
  )
}
