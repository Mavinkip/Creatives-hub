'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { FadeInSection, SkeletonCard } from '@/components/ui'
import { PRODUCTS } from '@/lib/constants'
import { motion } from 'framer-motion'

export default function Products() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 700)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      id="products"
      className="bg-brown-pale px-6 md:px-20 py-24"
      aria-labelledby="products-title"
    >
      <FadeInSection className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-14 gap-6">
        <div>
          <div className="section-label">What We Make</div>
          <h2 id="products-title" className="section-title">
            Handcrafted with
            <br />
            Purpose &amp; Pride
          </h2>
        </div>
        <a
          href="https://meshsoko.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-terracotta flex-shrink-0"
        >
          Shop on MESH Soko ↗
        </a>
      </FadeInSection>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {!loaded
          ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
          : PRODUCTS.map((product, i) => (
              <FadeInSection key={product.id} delay={i * 0.07}>
                <motion.article
                  className="bg-white overflow-hidden cursor-pointer"
                  whileHover={{ y: -7, scale: 1.01 }}
                  transition={{ duration: 0.3 }}
                  tabIndex={0}
                  role="article"
                >
                  {/* Real photo */}
                  <div className="h-[220px] relative overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover object-center transition-transform duration-500 hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    {/* Dark overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    {product.tag && (
                      <span
                        className={`absolute top-4 left-4 text-[0.62rem] tracking-[0.12em] uppercase px-2.5 py-1 z-10 ${
                          product.tagStyle === 'terra'
                            ? 'bg-terracotta text-white'
                            : 'bg-green-deep text-green-light'
                        }`}
                      >
                        {product.tag}
                      </span>
                    )}
                  </div>

                  <div className="p-6 border-t-[3px] border-green-light flex flex-col gap-2">
                    <h3 className="font-serif text-[1.1rem] font-bold text-green-deep">
                      {product.name}
                    </h3>
                    <p className="text-[0.85rem] text-[#777] leading-[1.6]">{product.desc}</p>
                    <a
                      href={product.link}
                      target={product.link.startsWith('http') ? '_blank' : undefined}
                      rel={product.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="inline-block mt-1 text-[0.78rem] font-semibold text-terracotta uppercase tracking-[0.06em] transition-all duration-200 hover:text-green-mid hover:tracking-[0.1em]"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {product.link.startsWith('http') ? 'View on MESH Soko →' : 'Get in Touch →'}
                    </a>
                  </div>
                </motion.article>
              </FadeInSection>
            ))}
      </div>
    </section>
  )
}
