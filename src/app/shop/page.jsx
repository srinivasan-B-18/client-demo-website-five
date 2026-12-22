
'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  FiSearch,
  FiSliders,
  FiArrowUpRight,
  FiShoppingBag,
  FiStar,
  FiHeart,
  FiCheck,
} from 'react-icons/fi'
import { useAppContext } from '@/context/AppContext'
import { getProductStartingPrice, getProductStartingSize } from '@/data/data'

const categories = [
  'All Products',
  'PROTEIN',
  'STRENGTH',
  'MASS GAINER',
  'PRE WORKOUT',
]

const formatPrice = (price) =>
  `₹${Number(price).toLocaleString('en-IN')}`

const ShopPage = () => {
  const {
    products,
    addToWishlist,
    removeFromWishlist,
    isWishlisted,
    isInitialized,
  } = useAppContext()

  const [activeCategory, setActiveCategory] = useState('All Products')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('featured')

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        activeCategory === 'All Products' ||
        product.categoryLabel === activeCategory

      const matchesSearch =
        product.name.toLowerCase().includes(search.trim().toLowerCase())

      return matchesCategory && matchesSearch
    })

    if (sortBy === 'low') {
      result = [...result].sort(
        (a, b) => getProductStartingPrice(a) - getProductStartingPrice(b)
      )
    }

    if (sortBy === 'high') {
      result = [...result].sort(
        (a, b) => getProductStartingPrice(b) - getProductStartingPrice(a)
      )
    }

    if (sortBy === 'featured') {
      result = [...result].sort(
        (a, b) => Number(b.featured) - Number(a.featured)
      )
    }

    return result
  }, [products, activeCategory, search, sortBy])

  const toggleWishlist = (e, product) => {
    e.preventDefault()
    e.stopPropagation()

    if (isWishlisted(product.id)) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  const clearFilters = () => {
    setSearch('')
    setActiveCategory('All Products')
    setSortBy('featured')
  }

  if (!isInitialized) {
    return (
      <main className="min-h-screen bg-white px-5 pt-40">
        <div className="mx-auto max-w-7xl animate-pulse">
          <div className="h-10 w-64 rounded bg-gray-100" />
          <div className="mt-8 h-56 rounded-2xl bg-gray-100" />
          <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="aspect-[4/5] rounded-xl bg-gray-100"
              />
            ))}
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-white text-[#171717]">
      <section className="mx-auto max-w-[1450px] px-5 pb-24 pt-28 sm:px-8 sm:pt-32 lg:px-12">

        <div className="mb-12">
          <p className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-[#FF7518]">
            <span className="h-[2px] w-7 bg-[#FF7518]" />
            THE PROFUEL COLLECTION
          </p>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <h1 className="text-4xl font-black uppercase leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                Shop <span className="text-[#FF7518]">Products.</span>
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-7 text-black/50">
                Discover premium nutrition and performance essentials
                designed to support your training and fitness goals.
              </p>
            </div>

            <p className="text-xs font-semibold uppercase tracking-wider text-black/35">
              FIND YOUR FUEL. BUILD YOUR STRENGTH.
            </p>
          </div>
        </div>

        <div className="relative mb-14 flex min-h-[240px] items-center overflow-hidden rounded-2xl bg-[#101010] px-7 py-10 sm:min-h-[290px] sm:px-14">
          <div className="absolute -right-10 top-0 h-full w-1/2 bg-[#FF7518]/15 blur-[90px]" />

          <div className="absolute -right-3 bottom-[-65px] select-none text-[230px] font-black italic leading-none text-white/[0.035] sm:right-12 sm:text-[300px]">
            P
          </div>

          <div className="relative z-10 max-w-xl">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.25em] text-[#FF7518]">
              PERFORMANCE STARTS HERE
            </p>

            <h2 className="text-3xl font-black uppercase leading-[1.05] text-white sm:text-5xl">
              Fuel Your
              <span className="block text-[#FF7518]">Next Level.</span>
            </h2>

            <p className="mt-4 max-w-sm text-xs leading-6 text-white/45 sm:text-sm">
              Every workout deserves the right nutrition. Find the fuel
              that keeps you moving forward.
            </p>
          </div>
        </div>

        <div className="mb-9 space-y-6">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em]">
                Explore Our Collection
              </p>
              <p className="mt-1 text-[11px] text-black/40">
                Find the right supplement for your goals.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-black/35" />

                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="h-12 w-full rounded-lg border border-black/10 bg-[#F8F8F8] pl-11 pr-4 text-xs outline-none transition-colors focus:border-[#FF7518] sm:w-60"
                />
              </div>

              <div className="relative">
                <FiSliders className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#FF7518]" />

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-12 w-full cursor-pointer appearance-none rounded-lg border border-black/10 bg-[#F8F8F8] pl-11 pr-10 text-xs outline-none focus:border-[#FF7518] sm:w-52"
                >
                  <option value="featured">Featured Products</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-lg px-5 py-3 text-[10px] font-bold uppercase tracking-wider transition-all ${
                  activeCategory === category
                    ? 'bg-[#FF7518] text-white'
                    : 'bg-[#F5F5F5] text-black/55 hover:bg-black hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-7 flex items-center justify-between border-b border-black/10 pb-4">
          <h2 className="text-sm font-black uppercase tracking-wider">
            {activeCategory}
          </h2>

          <span className="text-[11px] font-semibold text-black/40">
            {filteredProducts.length} PRODUCTS
          </span>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((product, index) => {
              const wishlisted = isWishlisted(product.id)
              const startingPrice = getProductStartingPrice(product)
              const startingSize = getProductStartingSize(product)

              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="group min-w-0"
                >
                  <div className="relative overflow-hidden rounded-xl bg-[#F5F5F5] sm:rounded-2xl">

                    <Link
                      href={`/product/${product.id}`}
                      className="relative block aspect-[4/4.5] overflow-hidden"
                      aria-label={`View ${product.name}`}
                    >
                      <div className="absolute inset-0 flex items-center justify-center p-5 sm:p-8">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                          className="object-contain p-3 transition-transform duration-700 group-hover:scale-110 sm:p-5"
                        />
                      </div>

                      {product.featured && (
                        <span className="absolute left-3 top-3 z-10 flex items-center gap-1.5 bg-white px-2.5 py-2 text-[8px] font-extrabold uppercase tracking-wider text-[#FF7518] sm:left-4 sm:top-4 sm:text-[9px]">
                          <FiStar size={10} fill="currentColor" />
                          Featured
                        </span>
                      )}

                      <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-black shadow-sm transition-all group-hover:bg-[#FF7518] group-hover:text-white">
                        <FiArrowUpRight size={17} />
                      </span>
                    </Link>

                    <button
                      type="button"
                      onClick={(e) => toggleWishlist(e, product)}
                      aria-label={
                        wishlisted
                          ? 'Remove from wishlist'
                          : 'Add to wishlist'
                      }
                      className={`absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition-all sm:right-4 sm:top-4 ${
                        wishlisted
                          ? 'bg-[#FF7518] text-white'
                          : 'bg-white text-black/60 hover:bg-[#FF7518] hover:text-white'
                      }`}
                    >
                      <FiHeart
                        size={16}
                        fill={wishlisted ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  <div className="px-0.5 pt-4">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#FF7518]">
                        {product.categoryLabel}
                      </span>

                      <span className="text-[9px] font-medium text-black/35">
                        {product.sizes.length}{' '}
                        {product.sizes.length === 1 ? 'OPTION' : 'OPTIONS'}
                      </span>
                    </div>

                    <Link href={`/product/${product.id}`}>
                      <h3 className="min-h-10 text-xs font-extrabold leading-5 transition-colors group-hover:text-[#FF7518] sm:text-sm">
                        {product.name}
                      </h3>
                    </Link>

                    <p className="mt-1 line-clamp-1 text-[10px] text-black/40">
                      {product.subtitle}
                    </p>

                    <div className="mt-4 flex flex-wrap items-end justify-between gap-2 border-t border-black/10 pt-3">
                      <div>
                        <p className="mb-1 text-[9px] font-medium uppercase tracking-wider text-black/35">
                          Starting from
                        </p>

                        <p className="text-base font-black tracking-tight text-[#171717] sm:text-lg">
                          {formatPrice(startingPrice)}
                        </p>
                      </div>

                      <span className="pb-0.5 text-[9px] font-semibold text-black/40">
                        {startingSize?.label}
                      </span>
                    </div>

                    <Link
                      href={`/product/${product.id}`}
                      className="mt-4 flex h-10 items-center justify-center gap-2 rounded-lg bg-[#101010] text-[9px] font-bold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#FF7518]"
                    >
                      View Product
                      <FiArrowUpRight size={14} />
                    </Link>
                  </div>
                </motion.article>
              )
            })}
          </div>
        ) : (
          <div className="rounded-2xl bg-[#F7F7F7] px-5 py-20 text-center">
            <FiShoppingBag className="mx-auto mb-5 text-4xl text-black/20" />

            <h3 className="text-lg font-black uppercase">
              No Products Found
            </h3>

            <p className="mt-2 text-xs text-black/45">
              Try another search or category.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-7 bg-[#FF7518] px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-white hover:bg-[#101010]"
            >
              CLEAR FILTERS
            </button>
          </div>
        )}
      </section>
    </main>
  )
}

export default ShopPage
