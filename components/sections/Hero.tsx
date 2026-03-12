'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { AnimatedCounter } from '@/components/ui'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  return (
    <header className="min-h-screen grid grid-cols-1 md:grid-cols-2 relative overflow-hidden">
      {/* Left — content */}
      <div className="bg-green-deep flex flex-col justify-center px-8 md:px-20 pt-32 pb-20 relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(76,175,80,0.18)_0%,transparent_70%)]" />
        <div className="absolute -bottom-20 -right-16 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(199,110,77,0.18)_0%,transparent_70%)]" />

        <motion.span
          {...fadeUp(0)}
          className="inline-block text-[0.72rem] font-medium tracking-[0.18em] uppercase text-terracotta-light border border-terracotta/50 px-4 py-1.5 rounded-sm mb-8 w-fit"
        >
          Mathare, Nairobi · Women-Led · SDG 12
        </motion.span>

        <motion.h1
          {...fadeUp(0.15)}
          className="font-serif text-[clamp(2.8rem,4vw,4.5rem)] font-black text-cream leading-[1.05] mb-6"
        >
          Turning
          <br />
          <em className="not-italic text-green-light">TEXTILE Waste</em>
          <br />
          Into Worth
        </motion.h1>

        <motion.p
          {...fadeUp(0.3)}
          className="text-base text-cream/72 leading-[1.75] max-w-[420px] mb-10"
        >
          A youth- and women-led social enterprise in Mathare transforming TEXTILE
          waste into beautiful handcrafted products — and lasting livelihoods.
        </motion.p>

        <motion.div {...fadeUp(0.45)} className="flex flex-wrap gap-4">
          <a href="#products" className="btn-primary">Our Products</a>
          <a href="#impact" className="btn-terracotta">Our Impact</a>
          <a href="#mission" className="btn-outline-light">Our Story</a>
        </motion.div>
      </div>

      {/* Right — real photo */}
      <div className="relative min-h-[420px] overflow-hidden">
        <Image
          src="/images/products-display.jpg"
          alt="Upcycled products displayed at Upcyclers Creative Hub — clothing, bags and woven mats against a green wall"
          fill
          priority
          className="object-cover object-center"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-green-deep/60 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-green-deep/30 to-transparent" />

        {/* Badge */}
        <motion.div
          className="absolute bottom-12 right-12 bg-green-deep text-cream w-[110px] h-[110px] rounded-full flex flex-col items-center justify-center text-center font-serif shadow-[0_8px_30px_rgba(26,58,26,0.5)] border-2 border-green-light/40"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          aria-label="22 Women Employed"
        >
          <AnimatedCounter
            target={22}
            className="text-[1.8rem] font-black text-green-light leading-none block"
          />
          <span className="text-[0.52rem] tracking-[0.1em] uppercase text-cream/65 mt-1">
            Women<br />Employed
          </span>
        </motion.div>

        {/* Bottom caption */}
        <div className="absolute bottom-0 left-0 right-0 px-8 py-5 bg-gradient-to-t from-green-deep/80 to-transparent">
          <p className="text-cream/80 text-[0.78rem] tracking-wide">
            ✂️ Handcrafted in Mathare &nbsp;·&nbsp; 100% Upcycled TEXTILE Materials
          </p>
        </div>
      </div>
    </header>
  )
}
