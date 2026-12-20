
'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  BsArrowUp,
  BsArrowUpRight,
} from 'react-icons/bs'
import {
  FiInstagram,
  FiFacebook,
  FiYoutube,
  FiMessageCircle,
} from 'react-icons/fi'

const Footer = () => {
  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/shop' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ]

  const information = [
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms & Conditions', href: '/terms' },
    { name: 'Shipping Policy', href: '/shipping-policy' },
    { name: 'Returns & Refunds', href: '/returns' },
  ]

  const socialLinks = [
    {
      name: 'Instagram',
      href: 'https://instagram.com/yourusername',
      icon: FiInstagram,
    },
    {
      name: 'Facebook',
      href: 'https://facebook.com/yourusername',
      icon: FiFacebook,
    },
    {
      name: 'YouTube',
      href: 'https://youtube.com/@yourusername',
      icon: FiYoutube,
    },
    {
      name: 'WhatsApp',
      href: 'https://wa.me/91XXXXXXXXXX',
      icon: FiMessageCircle,
    },
  ]

  return (
    <footer
      id="top"
      className="overflow-hidden bg-[#101010] px-6 pt-20 md:px-12"
    >
      <div className="mx-auto max-w-7xl">

        {/* Main CTA */}
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-16 md:flex-row md:items-end">
          <div>
            <p className="mb-6 text-[10px] font-bold uppercase tracking-[4px] text-[#FF7518]">
              / YOUR NEXT LEVEL STARTS HERE
            </p>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="font-heading text-6xl font-black uppercase leading-[0.85] tracking-tight text-white sm:text-8xl md:text-[100px]"
            >
              FUEL YOUR
              <span className="block text-[#FF7518]">
                AMBITION.
              </span>
            </motion.h2>
          </div>

          <Link
            href="/shop"
            className="group flex w-fit items-center gap-5 bg-[#FF7518] px-7 py-5 text-[10px] font-black uppercase tracking-[2px] text-black transition-all duration-300 hover:bg-[#FFE0C2]"
          >
            Explore Products
            <BsArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* Footer Content */}
        <div className="grid gap-12 border-b border-white/10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <h3 className="font-heading text-4xl font-black uppercase tracking-tight text-white">
                PRO<span className="text-[#FF7518]">FUEL.</span>
              </h3>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/40">
              Fuel your fitness journey with sports nutrition essentials
              designed to support your goals.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-6 text-[10px] font-bold uppercase tracking-[3px] text-[#FF7518]">
              Explore
            </h4>

            <div className="flex flex-col items-start gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm text-white/50 transition-colors duration-300 hover:text-[#FF7518]"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Information */}
          <div>
            <h4 className="mb-6 text-[10px] font-bold uppercase tracking-[3px] text-[#FF7518]">
              Information
            </h4>

            <div className="flex flex-col items-start gap-4">
              {information.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm text-white/50 transition-colors duration-300 hover:text-[#FF7518]"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="mb-6 text-[10px] font-bold uppercase tracking-[3px] text-[#FF7518]">
              Follow Us
            </h4>

            <p className="mb-6 max-w-xs text-sm leading-7 text-white/40">
              Stay connected and discover what's new at PRO FUEL.
            </p>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon

                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{
                      y: -5,
                      backgroundColor: '#FF7518',
                      color: '#101010',
                    }}
                    whileTap={{ scale: 0.92 }}
                    className="flex h-11 w-11 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] text-white/70 transition-colors duration-300 hover:border-[#FF7518]"
                  >
                    <Icon size={19} />
                  </motion.a>
                )
              })}
            </div>

            <p className="mt-5 text-[9px] font-medium uppercase tracking-[1.5px] text-white/30">
              CONNECT. FOLLOW. GROW.
            </p>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col justify-between gap-5 py-7 sm:flex-row sm:items-center">

          <p className="text-[10px] font-medium uppercase tracking-[1.5px] text-white/30">
            © {new Date().getFullYear()} PRO FUEL. ALL RIGHTS RESERVED.
          </p>

          <p className="text-[10px] font-bold uppercase tracking-[2px] text-white/40">
            BUILT FOR <span className="text-[#FF7518]">PROGRESS.</span>
          </p>

          <a
            href="#top"
            className="group flex w-fit items-center gap-3 text-[10px] font-bold uppercase tracking-[2px] text-white/50 transition-colors hover:text-[#FF7518]"
          >
            Back To Top

            <span className="flex h-8 w-8 items-center justify-center border border-white/10 transition-colors group-hover:border-[#FF7518]">
              <BsArrowUp size={15} />
            </span>
          </a>

        </div>

      </div>
    </footer>
  )
}

export default Footer
