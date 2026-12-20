
'use client'

import { motion } from 'framer-motion'
import {
  FiShield,
  FiAward,
  FiTruck,
  FiHeart,
  FiArrowUpRight,
} from 'react-icons/fi'

const features = [
  {
    id: '01',
    title: 'QUALITY YOU TRUST',
    description:
      'Carefully selected products from trusted supplement brands to support your fitness journey.',
    icon: FiShield,
    label: 'QUALITY FIRST',
    style: 'bg-[#191919]',
  },
  {
    id: '02',
    title: 'PREMIUM SELECTION',
    description:
      'Explore a curated range of sports nutrition essentials for your everyday training needs.',
    icon: FiAward,
    label: 'BUILT FOR YOU',
    style: 'bg-[#211b17]',
  },
  {
    id: '03',
    title: 'RELIABLE DELIVERY',
    description:
      'Get your fitness essentials delivered with a smooth and convenient shopping experience.',
    icon: FiTruck,
    label: 'AT YOUR DOORSTEP',
    style: 'bg-[#191919]',
  },
  {
    id: '04',
    title: 'FITNESS FIRST',
    description:
      'Find the right nutrition essentials to complement your goals, training and lifestyle.',
    icon: FiHeart,
    label: 'YOUR JOURNEY',
    style: 'bg-[#211b17]',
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
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

const WhyChoose = () => {
  return (
    <section className="relative overflow-hidden bg-[#101010] px-4 py-16 sm:px-6 md:py-24">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#FF7518]/[0.07] blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#FF7518]/[0.05] blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-[2px] w-7 bg-[#FF7518]" />
              <p className="text-[9px] font-bold uppercase tracking-[3px] text-[#FF7518] sm:text-[10px]">
                The PROFUEL Difference
              </p>
            </div>

            <h2 className="max-w-2xl text-3xl font-extrabold uppercase leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
              MORE THAN
              <br />
              <span className="text-[#FF7518]">JUST SUPPLEMENTS.</span>
            </h2>

            <p className="mt-4 max-w-lg text-xs leading-6 text-white/45 sm:text-sm">
              Your fitness journey deserves quality products, a reliable
              shopping experience and the right essentials to keep moving.
            </p>
          </div>

          <div className="flex items-center gap-3 border-t border-white/10 pt-4 md:border-l md:border-t-0 md:pb-2 md:pl-6 md:pt-0">
            <span className="text-4xl font-extrabold text-[#FF7518] sm:text-5xl">
              04
            </span>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[2px] text-white">
                Reasons to Choose Us
              </p>
              <p className="mt-1 text-[10px] text-white/35">
                Made for your fitness journey
              </p>
            </div>
          </div>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
        >
          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <motion.div
                key={feature.id}
                variants={cardVariants}
                whileHover={{ y: -7 }}
                className={`group relative flex min-h-[205px] flex-col overflow-hidden rounded-lg border border-white/[0.07] p-4 transition-colors duration-500 hover:border-[#FF7518]/50 sm:min-h-[250px] sm:rounded-xl sm:p-6 ${feature.style}`}
              >
                {/* Decorative Number */}
                <span className="absolute right-3 top-2 text-5xl font-black text-white/[0.035] sm:right-4 sm:top-3 sm:text-6xl">
                  {feature.id}
                </span>

                {/* Icon */}
                <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-[#FF7518]/20 bg-[#FF7518]/10 text-[#FF7518] transition-all duration-500 group-hover:rotate-6 group-hover:bg-[#FF7518] group-hover:text-black sm:h-12 sm:w-12">
                  <Icon size={21} />
                </div>

                {/* Content */}
                <div className="relative z-10 mt-auto pt-8 sm:pt-10">
                  <p className="mb-2 text-[7px] font-bold uppercase tracking-[1.5px] text-[#FF7518] sm:text-[9px] sm:tracking-[2px]">
                    {feature.label}
                  </p>

                  <h3 className="text-xs font-extrabold leading-5 text-white sm:text-sm sm:leading-6">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-[9px] leading-4 text-white/40 sm:text-[11px] sm:leading-5">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom Accent */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#FF7518] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center"
        >
          <p className="max-w-lg text-xs leading-6 text-white/50 sm:text-sm">
            Train with purpose. Choose your essentials. Keep pushing forward.
          </p>

          <a
            href="/shop"
            className="group flex items-center gap-2 text-[9px] font-bold uppercase tracking-[2px] text-[#FF7518] transition-colors hover:text-white"
          >
            Discover PROFUEL
            <FiArrowUpRight
              size={15}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </motion.div>

      </div>
    </section>
  )
}

export default WhyChoose
