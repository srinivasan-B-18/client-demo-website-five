
'use client'

import { Suspense, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiSearch,
  FiArrowUpRight,
  FiMenu,
  FiX,
} from 'react-icons/fi'
import { BiShoppingBag } from 'react-icons/bi'
import { useAppContext } from '@/context/AppContext'

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'Shop', href: '/shop' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
]

const NavbarContent = () => {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const { cartCount, isInitialized } = useAppContext()

  const isActive = (href) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-3 pt-3 sm:px-5 sm:pt-4">
      <motion.nav
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-7xl rounded-2xl border border-white/10 bg-[#101010]/95 shadow-xl shadow-black/20 backdrop-blur-2xl"
      >
        <div className="relative z-10 flex h-[65px] items-center justify-between px-4 sm:h-[72px] sm:px-6 md:px-8">

          <motion.div whileHover={{ scale: 1.03 }}>
            <Link href="/" onClick={closeMenu} className="flex flex-col">
              <h1 className="text-2xl font-heading font-extrabold tracking-tighter text-white sm:text-[28px]">
                PRO<span className="text-[#FF7518]">FUEL.</span>
              </h1>

              <span className="mt-[-3px] text-[7px] font-semibold tracking-[3.5px] text-white/40 sm:text-[8px]">
                BUILT FOR MORE
              </span>
            </Link>
          </motion.div>

          <div className="hidden items-center gap-8 lg:flex xl:gap-10">
            {navItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + index * 0.08 }}
              >
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  className={`group relative py-3 text-[10px] font-bold uppercase tracking-[1.8px] transition-colors duration-300 ${
                    isActive(item.href)
                      ? 'text-[#FF7518]'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  {item.name}

                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#FF7518] transition-all duration-300 ${
                      isActive(item.href)
                        ? 'w-full'
                        : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <Link
              href="/search"
              aria-label="Search"
              className="text-white/60 transition-colors hover:text-[#FF7518]"
            >
              <FiSearch size={19} />
            </Link>

            <Link
              href="/cart"
              aria-label={`Cart with ${cartCount} items`}
              className="relative text-white/60 transition-colors hover:text-[#FF7518]"
            >
              <BiShoppingBag size={21} />

              {isInitialized && cartCount > 0 && (
                <span className="absolute -right-2.5 -top-2 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#FF7518] px-1 text-[9px] font-extrabold text-white">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>

            <Link
              href="/shop"
              className="group hidden items-center gap-3 rounded-lg bg-[#FF7518] px-5 py-3 text-[10px] font-extrabold uppercase tracking-[1.3px] text-white transition-all duration-300 hover:bg-[#E96812] sm:flex"
            >
              Explore Store

              <FiArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition-colors hover:border-[#FF7518] hover:text-[#FF7518] lg:hidden"
            >
              {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden border-t border-white/10 bg-[#101010] lg:hidden"
            >
              <div className="px-5 pb-5 pt-3 sm:px-7">
                <div className="flex flex-col">
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.06 }}
                    >
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        className={`flex items-center justify-between border-b border-white/10 py-3.5 text-xs font-bold uppercase tracking-[1.8px] transition-colors ${
                          isActive(item.href)
                            ? 'text-[#FF7518]'
                            : 'text-white/70 hover:text-[#FF7518]'
                        }`}
                      >
                        {item.name}
                        <FiArrowUpRight size={16} />
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <Link
                  href="/cart"
                  onClick={closeMenu}
                  className="mt-4 flex items-center justify-between rounded-lg border border-white/10 px-4 py-3.5 text-xs font-bold uppercase tracking-[1.5px] text-white"
                >
                  <span className="flex items-center gap-3">
                    <BiShoppingBag size={18} />
                    My Cart
                  </span>
                  <span className="text-[#FF7518]">{cartCount}</span>
                </Link>

                <Link
                  href="/shop"
                  onClick={closeMenu}
                  className="mt-4 flex w-full items-center justify-center gap-3 rounded-lg bg-[#FF7518] px-5 py-3.5 text-[11px] font-extrabold uppercase tracking-[1.8px] text-white transition-colors hover:bg-[#E96812] sm:hidden"
                >
                  Explore Store
                  <FiArrowUpRight size={16} />
                </Link>

                <p className="mt-5 text-center text-[9px] font-semibold tracking-[2.5px] text-white/25">
                  BUILT FOR MORE. BUILT FOR YOU.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  )
}

const Navbar = () => {
  return (
    <Suspense
      fallback={
        <header className="fixed left-0 top-0 z-50 w-full px-3 pt-3 sm:px-5 sm:pt-4">
          <div className="mx-auto h-[65px] max-w-7xl rounded-2xl border border-white/10 bg-[#101010] sm:h-[72px]" />
        </header>
      }
    >
      <NavbarContent />
    </Suspense>
  )
}

export default Navbar
