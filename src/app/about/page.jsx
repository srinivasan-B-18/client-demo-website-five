
'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  FiArrowUpRight,
  FiTarget,
  FiAward,
  FiZap,
  FiShield,
  FiHeart,
  FiTrendingUp,
  FiArrowRight,
} from 'react-icons/fi'
import { img } from '@/assets/assets'

const values = [
  {
    number: '01',
    icon: FiTarget,
    title: 'PURPOSE DRIVEN',
    description:
      'Every product and decision is focused on helping you move closer to your fitness goals.',
  },
  {
    number: '02',
    icon: FiAward,
    title: 'QUALITY FIRST',
    description:
      'We believe your body deserves quality nutrition and products you can trust.',
  },
  {
    number: '03',
    icon: FiZap,
    title: 'PERFORMANCE',
    description:
      'Fuel your workouts, support recovery and keep pushing beyond your limits.',
  },
  {
    number: '04',
    icon: FiShield,
    title: 'TRUST & CARE',
    description:
      'We put our customers first and aim to make your fitness journey better every day.',
  },
]

const benefits = [
  {
    icon: FiHeart,
    title: 'MADE FOR FITNESS',
    description: 'Products selected with active lifestyles in mind.',
  },
  {
    icon: FiTrendingUp,
    title: 'YOUR PROGRESS MATTERS',
    description: 'Supporting your journey towards consistent improvement.',
  },
  {
    icon: FiShield,
    title: 'QUALITY FOCUSED',
    description: 'A commitment to quality and customer confidence.',
  },
]

const page = () => {
  return (
    <main className="overflow-hidden bg-white text-[#171717]">

      {/* HERO */}
      <section className="relative flex min-h-[650px] items-center overflow-hidden bg-[#101010] pt-28 text-white lg:min-h-[760px]">
        <div className="absolute inset-0">
          <Image
            src={img.banner}
            alt="ProFuel fitness and sports nutrition"
            fill
            priority
            className="object-cover opacity-30"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <p className="mb-6 flex items-center gap-3 text-xs font-bold tracking-[0.35em] text-[#FF7518]">
              <span className="h-[2px] w-10 bg-[#FF7518]" />
              GET TO KNOW US
            </p>

            <h1 className="text-6xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-[100px]">
              FUEL YOUR
              <br />
              <span className="text-[#FF7518]">AMBITION.</span>
            </h1>

            <p className="mt-8 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
              We believe fitness is more than a routine. It is a mindset,
              a commitment and a journey of becoming stronger every day.
              Welcome to ProFuel.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-4 bg-[#FF7518] px-7 py-4 text-sm font-bold text-white transition-all hover:bg-white hover:text-black"
              >
                EXPLORE PRODUCTS
                <FiArrowUpRight className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 border border-white/30 px-7 py-4 text-sm font-bold text-white transition-all hover:border-[#FF7518] hover:text-[#FF7518]"
              >
                CONTACT US
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 right-8 hidden text-right sm:block">
          <p className="text-[10px] font-bold tracking-[0.3em] text-white/40">
            BUILT FOR THE DRIVEN
          </p>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] items-center gap-16 lg:grid-cols-2 lg:gap-24">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-[#F2F2F2]">
              <Image
                src={img.section_1}
                alt="ProFuel fitness lifestyle"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <div className="absolute -bottom-7 -right-3 bg-[#FF7518] p-6 text-white sm:-right-7 sm:p-9">
              <p className="text-4xl font-black">PRO</p>
              <p className="mt-1 text-[10px] font-bold tracking-[0.25em]">
                FUEL YOUR POTENTIAL
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-5 text-xs font-bold tracking-[0.3em] text-[#FF7518]">
              OUR STORY
            </p>

            <h2 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              MORE THAN
              <br />
              <span className="text-[#FF7518]">JUST NUTRITION.</span>
            </h2>

            <div className="mt-8 space-y-5 text-sm leading-8 text-gray-500 sm:text-base">
              <p>
                At ProFuel, we believe that every fitness journey begins
                with a decision to become better. Whether you are starting
                your first workout or chasing your next personal best,
                your journey deserves the right support.
              </p>

              <p>
                Our goal is to make sports nutrition accessible and help
                fitness enthusiasts discover products that fit their
                individual goals and active lifestyles.
              </p>

              <p>
                We are here to support your dedication, celebrate your
                progress and remind you that every step forward matters.
              </p>
            </div>

            <div className="mt-9 border-l-4 border-[#FF7518] pl-5">
              <p className="text-xl font-black tracking-tight sm:text-2xl">
                TRAIN HARD. STAY FOCUSED.
                <span className="text-[#FF7518]"> BE PRO.</span>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* DARK STATEMENT */}
      <section className="bg-[#101010] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1400px] text-center">
          <p className="mb-7 text-xs font-bold tracking-[0.3em] text-[#FF7518]">
            THE PROFUEL MINDSET
          </p>

          <h2 className="mx-auto max-w-5xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-7xl">
            YOUR ONLY
            <span className="text-[#FF7518]"> LIMIT </span>
            IS THE ONE
            YOU SET YOURSELF.
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-sm leading-7 text-white/50 sm:text-base">
            Discipline builds consistency. Consistency creates progress.
            And progress is what keeps you moving forward.
          </p>
        </div>
      </section>

      {/* VALUES */}
      <section className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1400px]">

          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-xs font-bold tracking-[0.3em] text-[#FF7518]">
                WHAT WE STAND FOR
              </p>

              <h2 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                OUR CORE
                <span className="text-[#FF7518]"> VALUES.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-gray-500">
              The principles behind everything we do and every experience
              we aim to create.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px bg-gray-200 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon

              return (
                <motion.div
                  key={value.number}
                  whileHover={{ y: -5 }}
                  className="group bg-white p-8 transition-colors hover:bg-[#101010] hover:text-white lg:p-9"
                >
                  <div className="mb-12 flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-gray-400 group-hover:text-[#FF7518]">
                      / {value.number}
                    </span>

                    <Icon className="text-2xl text-[#FF7518]" />
                  </div>

                  <h3 className="mb-4 text-lg font-black">
                    {value.title}
                  </h3>

                  <p className="text-sm leading-7 text-gray-500 group-hover:text-white/50">
                    {value.description}
                  </p>

                  <div className="mt-8 h-[2px] w-10 bg-[#FF7518] transition-all duration-300 group-hover:w-full" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-[#F5F5F5] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] items-center gap-16 lg:grid-cols-2">

          <div>
            <p className="mb-5 text-xs font-bold tracking-[0.3em] text-[#FF7518]">
              WHY PROFUEL
            </p>

            <h2 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              SUPPORT YOUR
              <br />
              <span className="text-[#FF7518]">NEXT LEVEL.</span>
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-8 text-gray-500 sm:text-base">
              Your fitness goals are personal. That is why we focus on
              bringing together nutrition products and a shopping
              experience designed around your journey.
            </p>

            <div className="mt-10 space-y-8">
              {benefits.map((benefit) => {
                const Icon = benefit.icon

                return (
                  <div key={benefit.title} className="flex gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-white text-xl text-[#FF7518]">
                      <Icon />
                    </div>

                    <div>
                      <h3 className="mb-2 text-sm font-black tracking-wide">
                        {benefit.title}
                      </h3>
                      <p className="text-sm leading-6 text-gray-500">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden bg-[#222]">
              <Image
                src={img.section_2}
                alt="Fitness training and performance"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <div className="absolute -bottom-6 left-5 bg-[#FF7518] px-7 py-6 text-white sm:left-10">
              <p className="text-3xl font-black">BE PRO.</p>
              <p className="mt-1 text-[10px] font-bold tracking-[0.2em]">
                OWN YOUR JOURNEY
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#101010] px-5 py-28 text-center text-white sm:px-8 lg:py-36">
        <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#FF7518]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#FF7518]/10 blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative z-10 mx-auto max-w-4xl"
        >
          <p className="mb-6 text-xs font-bold tracking-[0.3em] text-[#FF7518]">
            YOUR JOURNEY STARTS HERE
          </p>

          <h2 className="text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-8xl">
            READY TO
            <br />
            <span className="text-[#FF7518]">BE PRO?</span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/50 sm:text-base">
            Take the next step towards your fitness goals.
            Discover your nutrition essentials with ProFuel.
          </p>

          <Link
            href="/shop"
            className="group mt-10 inline-flex items-center gap-4 bg-[#FF7518] px-8 py-5 text-sm font-black text-white transition-all hover:bg-white hover:text-black"
          >
            SHOP NOW
            <FiArrowRight className="transition-transform group-hover:translate-x-2" />
          </Link>
        </motion.div>
      </section>

    </main>
  )
}

export default page
