'use client'

import { img } from '@/assets/assets'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { CgMoveDown } from 'react-icons/cg'
import { BsArrowUpRight } from 'react-icons/bs'


const Banner = () => {
    return (
        <section className="relative min-h-screen overflow-hidden bg-[#101010]" id='top'>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(255,117,24,0.14),transparent_45%)]" />

        <div className="pointer-events-none absolute right-0 top-0 h-full w-[45%] bg-[#222222]/30 [clip-path:polygon(35%_0,100%_0,100%_100%,0_100%)]" />

        <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-6 pb-16 pt-32 md:px-12 lg:grid-cols-2 lg:gap-6">
            <div className="relative z-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="mb-7 flex items-center gap-3"
            >
                <span className="h-[2px] w-10 bg-[#FF7518]" />
                <p className="text-xs font-bold uppercase tracking-[4px] text-[#FF7518]">
                Premium Sports Nutrition
                </p>
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="font-heading text-6xl font-black uppercase leading-[0.9] tracking-tight text-white sm:text-7xl md:text-8xl"
            >
                FUEL YOUR
            </motion.h1>

            <motion.h1
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-heading text-6xl font-black uppercase leading-[0.9] tracking-tight text-[#FF7518] sm:text-7xl md:text-8xl"
            >
                LIMITS.
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="mt-8 max-w-md text-sm leading-7 text-white/55 sm:text-base"
            >
                Power your body. Elevate your performance. Discover premium sports
                nutrition designed to support your fitness journey.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="mt-10 flex flex-wrap items-center gap-7"
            >
                <Link
                href="/shop"
                className="group inline-flex items-center gap-5 bg-[#FF7518] px-7 py-4 text-xs font-black uppercase tracking-[2px] text-black transition-all duration-300 hover:bg-[#FFE0C2]"
                >
                Shop Now
                <BsArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
                </Link>

                <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70">
                    <CgMoveDown size={16} />
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[2px] text-white/45">
                    Push Beyond
                </span>
                </div>
            </motion.div>
            </div>

            <div className="relative flex min-h-[440px] items-center justify-center sm:min-h-[550px] lg:min-h-[650px]">
            <motion.div
                animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute h-72 w-72 rounded-full bg-[#FF7518]/20 blur-[100px] md:h-96 md:w-96"
            />

            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
                className="absolute h-[310px] w-[310px] rounded-full border border-dashed border-white/10 sm:h-[400px] sm:w-[400px] md:h-[480px] md:w-[480px]"
            />

            <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 65, repeat: Infinity, ease: 'linear' }}
                className="absolute h-[260px] w-[260px] rounded-full border border-[#FF7518]/10 sm:h-[340px] sm:w-[340px] md:h-[400px] md:w-[400px]"
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 h-[390px] w-full max-w-[500px] sm:h-[480px] md:h-[550px]"
            >
                <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative h-full w-full"
                >
                <Image
                    src={img.p_6}
                    alt="Pro Fuel premium sports nutrition product"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.55)]"
                />
                </motion.div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.5, x: -30, rotate: -15 }}
                animate={{ opacity: 1, scale: 1, x: 0, rotate: 0 }}
                transition={{
                duration: 1,
                delay: 0.9,
                ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute left-0 top-10 z-20 sm:left-2 sm:top-14 lg:left-0"
            >
                <motion.div
                animate={{ y: [0, -12, 0], rotate: [0, 3, 0] }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
                className="relative h-28 w-28 overflow-hidden rounded-full border border-[#FF7518]/50 bg-[#222222] p-1 shadow-[0_10px_40px_rgba(255,117,24,0.2)] sm:h-40 sm:w-40 md:h-48 md:w-48"
                >
                <Image
                    src={img.p_5}
                    alt="Pro Fuel sports nutrition collection"
                    fill
                    sizes="192px"
                    className="rounded-full object-cover"
                />

                <div className="absolute inset-0 rounded-full bg-black/15" />
                </motion.div>

                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-[#101010] px-3 py-2 sm:px-4">
                <p className="text-[7px] font-bold uppercase tracking-[2px] text-[#FF7518] sm:text-[8px]">
                    Premium Nutrition
                </p>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1.1 }}
                className="absolute bottom-5 right-0 z-20 border-l-2 border-[#FF7518] pl-4 sm:bottom-10 sm:right-2"
            >
                <p className="text-[9px] font-bold uppercase tracking-[3px] text-white/40">
                Performance Series
                </p>
                <p className="mt-1 text-xs font-black uppercase tracking-[2px] text-white">
                Pro Fuel<span className="text-[#FF7518]">.</span>
                </p>
            </motion.div>
            </div>
        </div>
        </section>
    )
}

export default Banner