
'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'

const ProductImages = ({ product }) => {
  const images = [product.image]

  const [activeImage, setActiveImage] = useState(0)

  return (
    <div className="mx-auto w-full max-w-[560px]">

      <div className="grid grid-cols-1 gap-3 md:grid-cols-[76px_1fr]">

        <div className="order-2 grid h-fit grid-cols-4 gap-3 md:order-1 md:grid-cols-1">

          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setActiveImage(index)}
              aria-label={`View product image ${index + 1}`}
              aria-pressed={activeImage === index}
              className={`relative aspect-square overflow-hidden rounded-xl border bg-[#191919] transition-all duration-300 ${
                activeImage === index
                  ? 'border-[#FF7518]'
                  : 'border-black/10 hover:border-[#FF7518]/50'
              }`}
            >
              <Image
                src={image}
                alt={`${product.name} thumbnail`}
                fill
                sizes="76px"
                className="object-contain p-2"
              />
            </button>
          ))}

        </div>

        <div className="relative aspect-[4/4.5] max-h-[500px] w-full overflow-hidden rounded-2xl border border-black/[0.06] bg-[#191919]">

          <div className="absolute right-4 top-4 z-10 text-xs font-medium text-white/50">
            {String(activeImage + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${product.id}-${activeImage}`}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <Image
                src={images[activeImage]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-contain p-4 md:p-6"
              />
            </motion.div>
          </AnimatePresence>

          <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">
              {product.categoryLabel}
            </span>

            <span className="h-[2px] w-8 bg-[#FF7518]" />
          </div>

        </div>

      </div>

    </div>
  )
}

export default ProductImages