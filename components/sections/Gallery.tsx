'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { FadeInSection } from '@/components/ui'

const GALLERY_ITEMS = [
  {
    src: '/images/artisans-workshop.jpg',
    alt: 'Artisans at work — sewing, weaving and crafting at Upcyclers Creative Hub',
    caption: 'Artisans at Work',
  },
  {
    src: '/images/fashion-show.jpg',
    alt: 'Community fashion show displaying upcycled clothing at the Hub',
    caption: 'Community Fashion Show',
  },
  {
    src: '/images/community-training.jpg',
    alt: 'Community training session on upcycling and TEXTILE waste',
    caption: 'Skills Training',
  },
  {
    src: '/images/women-workshop.jpg',
    alt: 'Women displaying handmade upcycled products at a workshop',
    caption: 'Workshop Showcase',
  },
  {
    src: '/images/waste-collection.jpg',
    alt: 'Community members collecting TEXTILE waste from Mathare riverbanks',
    caption: 'TEXTILE Waste Collection Drives',
  },
  {
    src: '/images/painted-baskets.jpg',
    alt: 'Hand-painted woven baskets — upcycled art from the Hub',
    caption: 'Painted Basket Art',
  },
]

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-cream px-6 md:px-20 py-24"
      aria-labelledby="gallery-title"
    >
      <FadeInSection>
        <div className="section-label">In Action</div>
        <h2 id="gallery-title" className="section-title">
          See the Hub
          <br />
          at Work
        </h2>
        <p className="text-base text-[#555] leading-[1.8] mt-4 max-w-[520px]">
          From riverside TEXTILE waste cleanup drives to community workshops and fashion shows —
          every photo tells the story of creativity, resilience, and change in Mathare.
        </p>
      </FadeInSection>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
        {GALLERY_ITEMS.map((item, i) => (
          <FadeInSection key={i} delay={i * 0.08}>
            <motion.div
              className="relative overflow-hidden group cursor-pointer"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.35 }}
            >
              <div className={`relative overflow-hidden ${i === 0 || i === 4 ? 'h-[320px]' : 'h-[240px]'}`}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-green-deep/0 group-hover:bg-green-deep/55 transition-all duration-300" />
                <div className="absolute inset-0 flex items-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-cream text-[0.82rem] font-semibold tracking-wide border-l-2 border-terracotta pl-3">
                    {item.caption}
                  </span>
                </div>
              </div>
            </motion.div>
          </FadeInSection>
        ))}
      </div>
    </section>
  )
}
