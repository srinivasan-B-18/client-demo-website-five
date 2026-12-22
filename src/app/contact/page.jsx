'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  FiArrowUpRight,
  FiMail,
  FiPhone,
  FiMapPin,
  FiInstagram,
  FiSend,
  FiMessageCircle,
  FiClock,
} from 'react-icons/fi'

const contactDetails = [
  {
    icon: FiMail,
    title: 'Email Us',
    value: 'support@profuel.com',
    href: 'mailto:support@profuel.com',
  },
  {
    icon: FiPhone,
    title: 'Call Us',
    value: '+91 98765 43210',
    href: 'tel:+919876543210',
  },
  {
    icon: FiMapPin,
    title: 'Our Location',
    value: 'Chennai, Tamil Nadu, India',
    href: 'https://maps.google.com/?q=Chennai+Tamil+Nadu',
  },
]

const faqs = [
  {
    question: 'How can I track my order?',
    answer:
      'Contact our support team with your order details and we will help you with the latest delivery status.',
  },
  {
    question: 'Can I get help choosing a supplement?',
    answer:
      'Absolutely. Reach out to us and our team can help you understand our products and choose the right option.',
  },
  {
    question: 'How long does delivery take?',
    answer:
      'Delivery timelines depend on your location. Contact our support team for assistance with your order.',
  },
]

const page = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const phone = '919876543210'

    const message = `Hello ProFuel!

Name: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject}

Message:
${formData.message}`

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <main className="min-h-screen bg-white text-[#101010]">
      <section className="relative overflow-hidden bg-[#101010] px-5 pb-20 pt-36 text-white md:px-10 md:pb-28 md:pt-44">
        <div className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#FF7518]/15 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[#FF7518]">
              <span className="h-[2px] w-8 bg-[#FF7518]" />
              GET IN TOUCH
            </p>

            <h1 className="max-w-5xl text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
              LET&apos;S TALK
              <span className="block text-[#FF7518]">PERFORMANCE.</span>
            </h1>

            <div className="mt-8 flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <p className="max-w-xl text-sm leading-7 text-white/55 md:text-base">
                Have a question about our products, your order, or your fitness
                journey? We&apos;re here to help you move forward.
              </p>

              <div className="flex items-center gap-3 text-sm font-semibold">
                <span className="h-2 w-2 rounded-full bg-[#FF7518]" />
                WE&apos;RE HERE TO HELP
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#FF7518]">
              CONTACT INFORMATION
            </p>

            <h2 className="text-4xl font-black uppercase leading-tight md:text-5xl">
              WE&apos;D LOVE
              <span className="block">TO HEAR FROM</span>
              <span className="text-[#FF7518]">YOU.</span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-7 text-black/55">
              Whether you need product guidance or order assistance, our team
              is ready to support you.
            </p>

            <div className="mt-12 space-y-8">
              {contactDetails.map((item, index) => {
                const Icon = item.icon

                return (
                  <motion.a
                    key={item.title}
                    href={item.href}
                    target={item.title === 'Our Location' ? '_blank' : undefined}
                    rel={item.title === 'Our Location' ? 'noreferrer' : undefined}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group flex items-center gap-5"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#101010] text-xl text-[#FF7518] transition-colors group-hover:bg-[#FF7518] group-hover:text-white">
                      <Icon />
                    </div>

                    <div>
                      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-black/40">
                        {item.title}
                      </p>
                      <p className="text-sm font-bold transition-colors group-hover:text-[#FF7518] md:text-base">
                        {item.value}
                      </p>
                    </div>

                    <FiArrowUpRight className="ml-auto text-xl text-black/30 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#FF7518]" />
                  </motion.a>
                )
              })}
            </div>

            <div className="mt-12 border-t border-black/10 pt-8">
              <p className="mb-5 text-xs font-bold uppercase tracking-widest text-black/40">
                FOLLOW OUR JOURNEY
              </p>

              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 text-sm font-bold transition-colors hover:text-[#FF7518]"
              >
                <FiInstagram className="text-xl" />
                FOLLOW US ON INSTAGRAM
                <FiArrowUpRight />
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#F5F5F5] p-6 sm:p-10 md:p-12"
          >
            <div className="mb-10">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#FF7518]">
                SEND US A MESSAGE
              </p>
              <h3 className="text-3xl font-black uppercase md:text-4xl">
                HOW CAN WE HELP?
              </h3>
              <p className="mt-3 text-sm text-black/50">
                Fill in the details below to connect with our team.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider">
                    Your Name
                  </label>
                  <input
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full border-b border-black/20 bg-transparent px-0 py-4 text-sm outline-none transition-colors placeholder:text-black/30 focus:border-[#FF7518]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full border-b border-black/20 bg-transparent px-0 py-4 text-sm outline-none transition-colors placeholder:text-black/30 focus:border-[#FF7518]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider">
                  Subject
                </label>
                <input
                  required
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this regarding?"
                  className="w-full border-b border-black/20 bg-transparent px-0 py-4 text-sm outline-none transition-colors placeholder:text-black/30 focus:border-[#FF7518]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider">
                  Your Message
                </label>
                <textarea
                  required
                  rows={5}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full resize-none border-b border-black/20 bg-transparent px-0 py-4 text-sm outline-none transition-colors placeholder:text-black/30 focus:border-[#FF7518]"
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 bg-[#FF7518] px-8 py-5 text-xs font-black uppercase tracking-widest text-white transition-colors hover:bg-[#101010] sm:w-fit"
              >
                SEND MESSAGE
                <FiSend className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>

              <p className="text-xs leading-5 text-black/40">
                Your message will open in WhatsApp so you can send it directly
                to our support team.
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#101010] px-5 py-16 text-white md:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#FF7518]">
              NEED QUICK SUPPORT?
            </p>
            <h2 className="text-3xl font-black uppercase leading-tight md:text-4xl">
              LET&apos;S GET YOU
              <span className="block text-[#FF7518]">BACK ON TRACK.</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/50">
              Connect with us directly for questions about products, orders,
              and your ProFuel experience.
            </p>
          </div>

          <div className="flex flex-col gap-4 md:items-end">
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-3 bg-[#FF7518] px-8 py-5 text-xs font-black uppercase tracking-widest transition-colors hover:bg-white hover:text-[#101010] md:w-fit"
            >
              <FiMessageCircle className="text-lg" />
              CHAT ON WHATSAPP
              <FiArrowUpRight />
            </a>

            <div className="flex items-center gap-2 text-xs text-white/40">
              <FiClock />
              SUPPORT THROUGH OUR CONTACT CHANNELS
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#FF7518]">
              GOT QUESTIONS?
            </p>
            <h2 className="text-4xl font-black uppercase md:text-5xl">
              QUICK ANSWERS.
            </h2>
          </div>

          <div className="divide-y divide-black/10 border-y border-black/10">
            {faqs.map((faq, index) => (
              <details key={index} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-bold uppercase sm:text-base">
                  {faq.question}
                  <span className="text-2xl font-normal text-[#FF7518] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pt-5 text-sm leading-7 text-black/55">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/shop"
              className="inline-flex items-center gap-3 text-xs font-black uppercase tracking-widest transition-colors hover:text-[#FF7518]"
            >
              EXPLORE OUR PRODUCTS
              <FiArrowUpRight className="text-lg" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default page