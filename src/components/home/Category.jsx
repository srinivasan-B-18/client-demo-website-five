
'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
} from 'react-icons/fi'
import { img } from '@/assets/assets'

const categories = [
  {
    name: 'Whey Protein',
    image: img.p_13,
    href: '/shop?category=whey-protein',
    number: '01',
  },
  {
    name: 'Creatine',
    image: img.p_11,
    href: '/shop?category=creatine',
    number: '02',
  },
  {
    name: 'Pre Workout',
    image: img.section_9,
    href: '/shop?category=pre-workout',
    number: '03',
  },
  {
    name: 'Mass Gainer',
    image: img.p_4,
    href: '/shop?category=mass-gainer',
    number: '04',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

const imageVariants = {
  rest: {
    scale: 1,
  },
  hover: {
    scale: 1.1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  tap: {
    scale: 1.04,
    transition: {
      duration: 0.25,
    },
  },
}

const Category = () => {
  const sliderRef = useRef(null)

  const scroll = (direction) => {
    if (!sliderRef.current) return

    sliderRef.current.scrollBy({
      left: direction === 'left' ? -320 : 320,
      behavior: 'smooth',
    })
  }

    return (
        <section className="overflow-hidden bg-[#101010] px-4 py-14 sm:px-6 md:py-20">
        <div className="mx-auto max-w-7xl">

            {/* Section Header */}
            <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-8 flex items-end justify-between sm:mb-10"
            >
            <div>
                <p className="mb-2 text-[9px] font-semibold uppercase tracking-[3px] text-[#FF7518] sm:text-[10px]">
                Explore Collection
                </p>

                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
                Shop by Category
                <span className="text-[#FF7518]">.</span>
                </h2>

                <p className="mt-2 max-w-md text-xs leading-6 text-white/40 sm:text-sm">
                Find the right fuel for your fitness journey.
                </p>
            </div>

            <div className="flex items-center gap-4">
                <Link
                href="/shop"
                className="hidden items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-white/50 transition-colors hover:text-[#FF7518] sm:flex"
                >
                View All
                <FiArrowUpRight size={14} />
                </Link>

                {/* Slider Controls */}
                <div className="flex gap-2">
                <motion.button
                    type="button"
                    whileHover={{
                    scale: 1.08,
                    backgroundColor: '#FF7518',
                    color: '#101010',
                    }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => scroll('left')}
                    aria-label="Previous categories"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/70 transition-colors"
                >
                    <FiArrowLeft size={16} />
                </motion.button>

                <motion.button
                    type="button"
                    whileHover={{
                    scale: 1.08,
                    backgroundColor: '#FF7518',
                    color: '#101010',
                    }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => scroll('right')}
                    aria-label="Next categories"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/70 transition-colors"
                >
                    <FiArrowRight size={16} />
                </motion.button>
                </div>
            </div>
            </motion.div>

            {/* Category Cards */}
            <motion.div
            ref={sliderRef}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4"
            >
            {categories.map((category) => (
                <motion.div
                key={category.name}
                variants={cardVariants}
                className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-[32%] lg:w-[24%]"
                >
                <motion.div
                    initial="rest"
                    animate="rest"
                    whileHover="hover"
                    whileTap="tap"
                    className="group"
                >
                    <Link
                    href={category.href}
                    className="relative block overflow-hidden rounded-xl border border-white/[0.08] bg-[#181818]"
                    >
                    <div className="relative aspect-[4/5] overflow-hidden">

                        {/* Category Image */}
                        <motion.div
                        variants={imageVariants}
                        className="absolute inset-0"
                        >
                        <Image
                            src={category.image}
                            alt={category.name}
                            fill
                            sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 24vw"
                            className="object-cover"
                        />
                        </motion.div>

                        {/* Image Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/20 transition-opacity duration-500 group-hover:from-black/80" />

                        {/* Top Number */}
                        <div className="absolute left-3 top-3 z-10">
                        <span className="rounded-md border border-white/20 bg-black/30 px-2.5 py-1.5 text-[9px] font-medium tracking-widest text-white/80 backdrop-blur-md uppercase font-semibold">
                            pro<span className='text-orange'>fuel</span>
                        </span>
                        </div>

                        {/* Category Content */}
                        <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-4 sm:p-5">
                        <div>
                            <p className="mb-2 text-[8px] font-semibold uppercase tracking-[2px] text-[#FF7518]">
                            Explore Products
                            </p>

                            <h3 className="text-lg font-bold text-white sm:text-xl">
                            {category.name}
                            </h3>
                        </div>

                        {/* Arrow Button */}
                        <motion.div
                            variants={{
                            rest: {
                                rotate: 0,
                                backgroundColor: 'rgba(255,255,255,0.1)',
                                color: '#ffffff',
                            },
                            hover: {
                                rotate: 45,
                                backgroundColor: '#FF7518',
                                color: '#101010',
                            },
                            tap: {
                                scale: 0.9,
                            },
                            }}
                            transition={{ duration: 0.3 }}
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full backdrop-blur-md"
                        >
                            <FiArrowUpRight size={19} />
                        </motion.div>
                        </div>

                        
                    </div>
                    </Link>
                </motion.div>
                </motion.div>
            ))}
            </motion.div>

            {/* Mobile View All */}
            <Link
            href="/shop"
            className="mt-5 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[2px] text-white/50 transition-colors hover:text-white sm:hidden"
            >
            Explore All Categories
            <FiArrowUpRight size={14} className="text-[#FF7518]" />
            </Link>

        </div>
        </section>
    )
}

export default Category
