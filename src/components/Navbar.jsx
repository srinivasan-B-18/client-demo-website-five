
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
    FiSearch,
    FiShoppingBag,
    FiArrowUpRight,
    FiMenu,
    FiX,
} from 'react-icons/fi'

const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/shop' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
]

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const pathname = usePathname()

    const isActive = (href) => {
        if (href === '/') return pathname === '/'
        return pathname.startsWith(href)
    }

    const closeMenu = () => setIsOpen(false)

    return (
        <header className="fixed top-0 left-0 z-50 w-full px-3 pt-4 sm:px-5 md:pt-5">
        <motion.nav
            initial={{ y: -70, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-white/10 bg-[#101010]/95 shadow-2xl shadow-black/30 backdrop-blur-2xl"
        >
            <div className="pointer-events-none absolute -top-24 left-1/3 h-40 w-64 rounded-full bg-[#FF7518]/10 blur-[80px]" />

            <div className="relative z-10 flex h-[72px] items-center justify-between px-4 sm:px-6 md:h-[82px] md:px-8">

            {/* Logo */}
            <motion.div whileHover={{ scale: 1.04 }}>
                <Link href="/" onClick={closeMenu} className="flex flex-col">
                <h1 className="text-2xl font-heading font-extrabold tracking-tighter text-white sm:text-3xl">
                    PRO<span className="text-[#FF7518]">FUEL.</span>
                </h1>
                <span className="mt-[-3px] text-[7px] font-medium tracking-[4px] text-[#FFE0C2] sm:text-[8px]">
                    BUILT FOR MORE
                </span>
                </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-8 lg:flex xl:gap-10">
                {navItems.map((item, index) => (
                <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                >
                    <Link
                    href={item.href}
                    className={`group relative py-3 text-[11px] font-semibold uppercase tracking-[2px] transition-colors duration-300 ${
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

            {/* Right Actions */}
            <div className="flex items-center gap-3 sm:gap-5">

                <Link
                href="/search"
                aria-label="Search"
                className="text-white/70 transition-colors hover:text-[#FF7518]"
                >
                <FiSearch size={20} />
                </Link>

                <Link
                href="/cart"
                aria-label="Shopping cart"
                className="relative text-white/70 transition-colors hover:text-[#FF7518]"
                >
                <FiShoppingBag size={20} />
                </Link>

                {/* Desktop CTA */}
                <Link
                href="/shop"
                className="group hidden items-center gap-3 bg-[#FF7518] px-5 py-3 text-[10px] font-bold uppercase tracking-[1.5px] text-black transition-all duration-300 hover:bg-[#FFE0C2] sm:flex"
                >
                Explore Store
                <FiArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
                </Link>

                {/* Mobile Menu Button */}
                <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors hover:border-[#FF7518]/50 hover:text-[#FF7518] lg:hidden"
                >
                {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
                </button>
            </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
            {isOpen && (
                <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden border-t border-white/10 lg:hidden"
                >
                <div className="px-5 pb-6 pt-4 sm:px-7">

                    <div className="flex flex-col">
                    {navItems.map((item, index) => (
                        <motion.div
                        key={item.name}
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.07 }}
                        >
                        <Link
                            href={item.href}
                            onClick={closeMenu}
                            className={`flex items-center justify-between border-b border-white/[0.07] py-4 text-sm font-semibold uppercase tracking-[2px] transition-colors ${
                            isActive(item.href)
                                ? 'text-[#FF7518]'
                                : 'text-white/70 hover:text-white'
                            }`}
                        >
                            {item.name}
                            <FiArrowUpRight size={17} />
                        </Link>
                        </motion.div>
                    ))}
                    </div>

                    <Link
                    href="/shop"
                    onClick={closeMenu}
                    className="mt-6 flex w-full items-center justify-center gap-3 bg-[#FF7518] px-5 py-4 text-xs font-bold uppercase tracking-[2px] text-black transition-colors hover:bg-[#FFE0C2]"
                    >
                    Explore Store
                    <FiArrowUpRight size={17} />
                    </Link>

                    <p className="mt-5 text-center text-[9px] tracking-[3px] text-white/30">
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

export default Navbar
