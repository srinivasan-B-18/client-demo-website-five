
'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  FiArrowLeft,
  FiArrowRight,
  FiMinus,
  FiPlus,
  FiShoppingBag,
  FiTrash2,
  FiTruck,
  FiShield,
  FiMessageCircle,
} from 'react-icons/fi'
import { useAppContext } from '@/context/AppContext'

const FREE_DELIVERY_LIMIT = 1999
const DELIVERY_CHARGE = 99
const WHATSAPP_NUMBER = '91XXXXXXXXXX'

const formatPrice = (price) =>
  `₹${Number(price || 0).toLocaleString('en-IN')}`

const CartSkeleton = () => (
  <main className="min-h-screen bg-white px-5 pt-32 pb-20">
    <div className="mx-auto max-w-7xl animate-pulse">
      <div className="mb-10 h-8 w-56 rounded-lg bg-gray-100" />

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-40 rounded-2xl bg-gray-100"
            />
          ))}
        </div>

        <div className="h-80 rounded-2xl bg-gray-100" />
      </div>
    </div>
  </main>
)

const CartPage = () => {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartCount,
    isInitialized,
    products,
  } = useAppContext()

  const [hasMounted, setHasMounted] = useState(false)

  useEffect(() => {
    setHasMounted(true)
  }, [])

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) =>
          total +
          Number(item.price || 0) * Number(item.quantity || 0),
        0
      ),
    [cartItems]
  )

  const deliveryCharge =
    subtotal === 0 || subtotal >= FREE_DELIVERY_LIMIT
      ? 0
      : DELIVERY_CHARGE

  const total = subtotal + deliveryCharge

  const remainingAmount = Math.max(
    0,
    FREE_DELIVERY_LIMIT - subtotal
  )

  const deliveryProgress = Math.min(
    100,
    (subtotal / FREE_DELIVERY_LIMIT) * 100
  )

  const getItemImage = (item) => {
    if (item.image) return item.image

    const product = products?.find(
      (product) => String(product.id) === String(item.id)
    )

    return product?.image || null
  }

  const getItemId = (item) =>
    item.cartItemId || `${item.id}-${item.size || 'default'}`

  const handleQuantity = (item, quantity) => {
    if (quantity < 1) return

    updateQuantity(getItemId(item), quantity)
  }

  const handleCheckout = () => {
    if (!cartItems.length) return

    if (!/^91\d{10}$/.test(WHATSAPP_NUMBER)) {
      alert('Please add your valid WhatsApp business number in the cart page.')
      return
    }

    const orderDetails = cartItems
      .map(
        (item, index) =>
          `${index + 1}. ${item.name}
Size: ${item.size || 'Standard'}
Quantity: ${item.quantity}
Price: ${formatPrice(item.price)}
Subtotal: ${formatPrice(item.price * item.quantity)}`
      )
      .join('\n\n')

    const message = `Hello ProFuel! I would like to place an order.

${orderDetails}

------------------------
Subtotal: ${formatPrice(subtotal)}
Delivery: ${deliveryCharge === 0 ? 'FREE' : formatPrice(deliveryCharge)}
Total: ${formatPrice(total)}

Please confirm my order. Thank you!`

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

    window.open(whatsappURL, '_blank', 'noopener,noreferrer')
  }

  if (!hasMounted || !isInitialized) {
    return <CartSkeleton />
  }

  if (cartItems.length === 0) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FAFAFA] px-5 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-lg text-center"
        >
          <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-full bg-orange-50">
            <FiShoppingBag className="text-4xl text-[#FF7518]" />
          </div>

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#FF7518]">
            Your Shopping Bag
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl">
            Your cart is empty.
          </h1>

          <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-gray-500">
            Looks like you haven't added anything to your cart yet.
            Discover our sports nutrition collection and find what
            works for your fitness goals.
          </p>

          <Link
            href="/shop"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#FF7518] px-8 py-4 text-sm font-bold text-white transition hover:bg-black"
          >
            Explore Products
            <FiArrowRight />
          </Link>
        </motion.div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#FAFAFA] px-5 pt-28 pb-20 text-[#171717] sm:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 flex flex-col justify-between gap-5 border-b border-gray-200 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#FF7518]">
              Your Shopping Bag
            </p>

            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
              Shopping Cart<span className="text-[#FF7518]">.</span>
            </h1>

            <p className="mt-3 text-sm text-gray-500">
              {cartCount} {cartCount === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-[#FF7518]"
          >
            <FiArrowLeft />
            Continue Shopping
          </Link>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-3">

          <section className="space-y-4 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">
                Cart Items
                <span className="ml-2 text-sm font-medium text-gray-400">
                  ({cartCount})
                </span>
              </h2>

              <button
                onClick={clearCart}
                className="text-xs font-semibold text-gray-400 transition hover:text-red-500"
              >
                Clear Cart
              </button>
            </div>

            {cartItems.map((item, index) => {
              const image = getItemImage(item)
              const itemTotal =
                Number(item.price || 0) * Number(item.quantity || 0)

              return (
                <motion.article
                  key={getItemId(item)}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-2xl border border-gray-100 bg-white p-4 sm:p-5"
                >
                  <div className="flex gap-4 sm:gap-6">

                    <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-[#F5F5F5] sm:h-36 sm:w-36">
                      {image ? (
                        <Image
                          src={image}
                          alt={item.name || 'Product'}
                          fill
                          sizes="(max-width: 640px) 112px, 144px"
                          className="object-contain p-3"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <FiShoppingBag className="text-3xl text-gray-300" />
                        </div>
                      )}
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">

                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF7518]">
                              {item.categoryLabel || item.category || 'SPORTS NUTRITION'}
                            </p>

                            <h3 className="text-sm font-bold leading-6 text-[#171717] sm:text-lg">
                              {item.name}
                            </h3>

                            <p className="mt-1 text-xs text-gray-400">
                              Size: {item.size || 'Standard'}
                            </p>
                          </div>

                          <button
                            onClick={() => removeFromCart(getItemId(item))}
                            aria-label={`Remove ${item.name} from cart`}
                            className="shrink-0 rounded-full p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                          >
                            <FiTrash2 size={17} />
                          </button>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
                        <div className="flex items-center rounded-full border border-gray-200">
                          <button
                            onClick={() =>
                              handleQuantity(item, Number(item.quantity) - 1)
                            }
                            disabled={Number(item.quantity) <= 1}
                            aria-label="Decrease quantity"
                            className="flex h-9 w-9 items-center justify-center text-gray-500 transition hover:text-[#FF7518] disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <FiMinus size={13} />
                          </button>

                          <span className="min-w-8 text-center text-sm font-bold">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              handleQuantity(item, Number(item.quantity) + 1)
                            }
                            aria-label="Increase quantity"
                            className="flex h-9 w-9 items-center justify-center text-gray-500 transition hover:text-[#FF7518]"
                          >
                            <FiPlus size={13} />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-[10px] text-gray-400">
                            Item Total
                          </p>
                          <p className="text-base font-bold text-[#171717] sm:text-lg">
                            {formatPrice(itemTotal)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </section>

          <aside className="lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">

              <div className="bg-[#171717] px-6 py-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                  Order Summary
                </p>

                <h2 className="mt-2 text-2xl font-bold">
                  Checkout<span className="text-[#FF7518]">.</span>
                </h2>
              </div>

              <div className="p-6">

                <div className="mb-6 rounded-xl bg-[#FAFAFA] p-4">
                  <div className="mb-3 flex items-center gap-2">
                    <FiTruck className="text-[#FF7518]" />
                    <p className="text-xs font-bold">
                      {remainingAmount === 0
                        ? 'You unlocked free delivery!'
                        : `Add ${formatPrice(remainingAmount)} for free delivery`}
                    </p>
                  </div>

                  <div className="h-1.5 overflow-hidden rounded-full bg-gray-200">
                    <div
                      className="h-full rounded-full bg-[#FF7518] transition-all duration-500"
                      style={{ width: `${deliveryProgress}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-4 border-b border-gray-100 pb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">
                      Subtotal ({cartCount} items)
                    </span>
                    <span className="font-semibold">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">
                      Delivery Charges
                    </span>

                    <span className={`font-semibold ${deliveryCharge === 0 ? 'text-green-600' : 'text-[#171717]'}`}>
                      {deliveryCharge === 0
                        ? 'FREE'
                        : formatPrice(deliveryCharge)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between py-6">
                  <span className="text-sm font-bold">
                    Total Amount
                  </span>

                  <span className="text-2xl font-bold">
                    {formatPrice(total)}
                  </span>
                </div>

                <button
                  onClick={handleCheckout}
                  className="flex w-full items-center justify-center gap-3 rounded-full bg-[#FF7518] px-6 py-4 text-sm font-bold text-white transition hover:bg-black"
                >
                  <FiMessageCircle size={18} />
                  Order via WhatsApp
                  <FiArrowRight />
                </button>

                <div className="mt-5 flex items-center justify-center gap-2 text-center text-[11px] text-gray-400">
                  <FiShield className="text-green-600" />
                  Order confirmation through WhatsApp
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-50 text-[#FF7518]">
                <FiTruck size={18} />
              </div>

              <div>
                <p className="text-xs font-bold">
                  Free Delivery
                </p>
                <p className="mt-1 text-[11px] text-gray-400">
                  On orders above {formatPrice(FREE_DELIVERY_LIMIT)}
                </p>
              </div>
            </div>

          </aside>
        </div>
      </div>
    </main>
  )
}

export default CartPage
