
'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  FiShoppingBag,
  FiZap,
  FiArrowUpRight,
  FiCheck,
} from 'react-icons/fi'
import { useAppContext } from '@/context/AppContext'
import { products } from '@/data/data'

const BestSeller = () => {
  const { addToCart } = useAppContext()
  const [addedProducts, setAddedProducts] = useState([])

  const handleAddToCart = (product) => {
    addToCart(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
      },
      product.size,
      1
    )

    setAddedProducts((previous) => [...previous, product.id])

    setTimeout(() => {
      setAddedProducts((previous) =>
        previous.filter((id) => id !== product.id)
      )
    }, 1500)
  }

const quickOrder = (product) => {
  const phoneNumber = '918838694221'

  const message = `Hello PROFUEL!

I would like to place an order.

Product: ${product.name}
Size: ${product.size || 'Default Size'}
Quantity: 1
Price: ${product.price}

Please confirm the availability and delivery details.

Thank you!`

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
}

  return (
    <section className="bg-white px-3 py-14 sm:px-6 sm:py-16 md:py-24">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end"
        >
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-[2px] w-7 bg-[#FF7518]" />
              <p className="text-[9px] font-bold uppercase tracking-[2px] text-[#FF7518] sm:text-[10px] sm:tracking-[3px]">
                The Most Wanted
              </p>
            </div>

            <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[#101010] sm:text-4xl md:text-5xl">
              Best Sellers<span className="text-[#FF7518]">.</span>
            </h2>

            <p className="mt-2 max-w-md text-[10px] leading-5 text-black/50 sm:mt-3 sm:text-sm sm:leading-6">
              Discover the supplements that fuel better workouts,
              stronger performance and real progress.
            </p>
          </div>

          <Link
            href="/shop"
            className="group flex w-fit items-center gap-2 border-b border-black/20 pb-2 text-[9px] font-bold uppercase tracking-[1.5px] text-[#101010] transition-colors hover:border-[#FF7518] hover:text-[#FF7518] sm:text-[10px] sm:tracking-[2px]"
          >
            Explore All Products
            <FiArrowUpRight
              size={14}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-4">
          {products.map((product, index) => {
            const isAdded = addedProducts.includes(product.id)

            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -5 }}
                className="group min-w-0 overflow-hidden rounded-lg border border-black/[0.07] bg-white shadow-[0_5px_20px_rgba(0,0,0,0.035)] transition-shadow duration-500 hover:shadow-[0_12px_30px_rgba(0,0,0,0.10)] sm:rounded-xl"
              >
                <div className={`relative m-1.5 overflow-hidden rounded-md sm:m-2 sm:rounded-lg ${product.color}`}>
                  <div className="relative aspect-[4/4.5] overflow-hidden">
                    <motion.div
                      className="absolute inset-0"
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover"
                      />
                    </motion.div>

                    <span className="absolute left-1.5 top-1.5 z-10 bg-black/80 px-1.5 py-1 text-[6px] font-bold tracking-wide text-white sm:left-3 sm:top-3 sm:px-2.5 sm:py-2 sm:text-[9px] sm:tracking-widest">
                      {product.subtitle}
                    </span>

                    <Link
                      href={`/product/${product.id}`}
                      aria-label={`View ${product.name}`}
                      className="absolute right-1.5 top-1.5 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-white text-black shadow-sm transition-all hover:bg-[#FF7518] sm:right-3 sm:top-3 sm:h-8 sm:w-8"
                    >
                      <FiArrowUpRight size={13} className="sm:h-4 sm:w-4" />
                    </Link>
                  </div>
                </div>

                <div className="px-2 pb-2.5 pt-1 sm:px-5 sm:pb-5 sm:pt-2">
                  <p className="mb-1.5 text-[7px] font-bold tracking-[1px] text-[#FF7518] sm:mb-2 sm:text-[9px] sm:tracking-[2px]">
                    {product.category}
                  </p>

                  <h3 className="min-h-8 text-[11px] font-bold leading-4 text-[#101010] transition-colors group-hover:text-[#FF7518] sm:min-h-0 sm:text-base sm:leading-normal">
                    {product.name}
                  </h3>

                  <p className="mt-1 line-clamp-1 text-[8px] text-black/40 sm:text-[10px]">
                    {product.subtitle}
                  </p>

                  <div className="mt-2 sm:mt-4">
                    <span className="text-sm font-extrabold text-[#101010] sm:text-lg">
                      {product.price}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-1 sm:mt-5 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => handleAddToCart(product)}
                      className={`flex min-w-0 items-center justify-center gap-1 rounded-md px-1 py-2.5 text-[7px] font-bold uppercase tracking-tight text-white transition-all sm:gap-1.5 sm:px-2 sm:py-3 sm:text-[10px] sm:tracking-wide ${
                        isAdded
                          ? 'bg-green-600'
                          : 'bg-[#101010] hover:bg-[#FF7518] hover:text-black'
                      }`}
                    >
                      {isAdded ? (
                        <FiCheck className="shrink-0" size={12} />
                      ) : (
                        <FiShoppingBag className="shrink-0" size={11} />
                      )}
                      <span className="truncate">
                        {isAdded ? 'Added' : 'Add to Cart'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => quickOrder(product)}
                      className="flex min-w-0 items-center justify-center gap-1 rounded-md border border-black bg-white px-1 py-2.5 text-[7px] font-bold uppercase tracking-tight text-black transition-all hover:border-[#FF7518] hover:bg-[#FF7518] sm:gap-1.5 sm:px-2 sm:py-3 sm:text-[10px] sm:tracking-wide"
                    >
                      <FiZap className="shrink-0" size={11} />
                      <span className="truncate">Quick Order</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-9 flex flex-col items-center justify-between gap-4 rounded-xl bg-[#101010] px-5 py-6 text-center sm:mt-12 sm:flex-row sm:px-9 sm:py-7 sm:text-left"
        >
          <div>
            <p className="text-[8px] font-bold uppercase tracking-[2px] text-[#FF7518] sm:text-[9px] sm:tracking-[3px]">
              Your Goals. Your Grind.
            </p>

            <h3 className="mt-2 text-lg font-extrabold uppercase text-white sm:text-2xl">
              Fuel Your Next Level.
            </h3>
          </div>

          <Link
            href="/shop"
            className="flex items-center gap-2 rounded-md bg-[#FF7518] px-5 py-3 text-[9px] font-bold uppercase tracking-[1.5px] text-black transition-colors hover:bg-white sm:px-6 sm:text-[10px]"
          >
            Shop Now
            <FiArrowUpRight size={15} />
          </Link>
        </motion.div>

      </div>
    </section>
  )
}

export default BestSeller
