
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FiHeart,
  FiMinus,
  FiPlus,
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiMessageCircle,
  FiCheck,
} from 'react-icons/fi'
import { BiShoppingBag } from 'react-icons/bi'
import { useAppContext } from '@/context/AppContext'

const ProductInformation = () => {
  const [selectedSize, setSelectedSize] = useState('2 KG')
  const [quantity, setQuantity] = useState(1)
  const [isAdded, setIsAdded] = useState(false)

  const {
    addToCart,
    addToWishlist,
    removeFromWishlist,
    isWishlisted,
  } = useAppContext()

  const product = {
    id: 1,
    name: 'Premium Whey Protein',
    category: 'Protein Supplement',
    image: null,
  }

  const sizes = [
    { label: '1 KG', price: 1499 },
    { label: '2 KG', price: 2499 },
    { label: '4 KG', price: 4499 },
  ]

  const selectedProduct = sizes.find(
    (size) => size.label === selectedSize
  )

  const originalPrice = Math.round(selectedProduct.price * 1.2)
  const wishlisted = isWishlisted(product.id)

  const handleAddToCart = () => {
    addToCart(
      {
        ...product,
        price: selectedProduct.price,
      },
      selectedSize,
      quantity
    )

    setIsAdded(true)

    setTimeout(() => {
      setIsAdded(false)
    }, 1500)
  }

  const handleWishlist = () => {
    if (wishlisted) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  const handleWhatsAppOrder = () => {
    const phoneNumber = '918838694221'

    const message = `Hello PROFUEL! I want to place an order.

Product: ${product.name}
Size: ${selectedSize}
Quantity: ${quantity}
Price: ₹${(selectedProduct.price * quantity).toLocaleString('en-IN')}

Please share the ordering details.`

    window.open(
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <div className="w-full max-w-lg text-[#171717]">
      <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF7518] mb-3">
        <span>PROFUEL</span>
        <span className="text-gray-300">/</span>
        <span className="text-gray-400">Sports Nutrition</span>
      </div>

      <div className="mb-4">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-[28px] sm:text-[34px] font-extrabold uppercase tracking-tight leading-[1.1]">
            Premium Whey <span className="text-[#FF7518]">Protein</span>
          </h1>

          <button
            onClick={handleWishlist}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`shrink-0 w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
              wishlisted
                ? 'bg-[#FFF1E8] border-[#FF7518] text-[#FF7518]'
                : 'border-gray-200 text-gray-500 hover:border-[#FF7518] hover:text-[#FF7518]'
            }`}
          >
            <FiHeart
              size={18}
              className={wishlisted ? 'fill-current' : ''}
            />
          </button>
        </div>

        <p className="text-gray-500 text-xs leading-6 mt-3 max-w-md">
          Fuel your performance with premium quality whey protein.
          Designed to support muscle recovery, strength and everyday fitness.
        </p>
      </div>

      <div className="flex items-center gap-2.5 mb-4">
        <span className="text-[10px] font-semibold text-green-600">
          In Stock
        </span>
      </div>

      <div className="border-y border-gray-200 py-4 mb-5">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-2xl font-extrabold">
            ₹{selectedProduct.price.toLocaleString('en-IN')}
          </span>

          <span className="text-sm text-gray-400 line-through">
            ₹{originalPrice.toLocaleString('en-IN')}
          </span>

          <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded">
            SAVE {Math.round((1 - selectedProduct.price / originalPrice) * 100)}%
          </span>
        </div>

        <p className="text-[10px] text-gray-400 mt-1.5">
          Inclusive of all applicable taxes
        </p>
      </div>

      <div className="mb-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[11px] font-bold uppercase tracking-wider">
            Select Size
          </h3>

          <span className="text-[10px] text-gray-400">
            Selected:{' '}
            <span className="font-bold text-black">{selectedSize}</span>
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {sizes.map((size) => (
            <button
              key={size.label}
              onClick={() => setSelectedSize(size.label)}
              className={`py-3 px-2 rounded-lg border transition-all ${
                selectedSize === size.label
                  ? 'border-[#FF7518] bg-[#FFF7F1] text-[#171717]'
                  : 'border-gray-200 bg-white text-gray-500 hover:border-[#FF7518]'
              }`}
            >
              <span className="block text-xs font-bold">
                {size.label}
              </span>

              <span className="block text-[10px] text-gray-500 mt-1">
                ₹{size.price.toLocaleString('en-IN')}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between mb-5">
        <h3 className="text-[11px] font-bold uppercase tracking-wider">
          Quantity
        </h3>

        <div className="flex items-center h-9 border border-gray-200 rounded-lg overflow-hidden">
          <button
            onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
            className="px-3 h-full text-gray-500 hover:text-[#FF7518] hover:bg-[#FFF1E8]"
            aria-label="Decrease quantity"
          >
            <FiMinus size={12} />
          </button>

          <span className="w-8 text-center text-xs font-bold">
            {quantity}
          </span>

          <button
            onClick={() => setQuantity((prev) => prev + 1)}
            className="px-3 h-full text-gray-500 hover:text-[#FF7518] hover:bg-[#FFF1E8]"
            aria-label="Increase quantity"
          >
            <FiPlus size={12} />
          </button>
        </div>
      </div>

      <div className="text-xs text-gray-500 mb-4">
        Total: <span className="font-extrabold text-black">₹{(selectedProduct.price * quantity).toLocaleString('en-IN')}</span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 mb-6">
        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleWhatsAppOrder}
          className="flex-1 flex items-center justify-center gap-2 bg-[#FF7518] hover:bg-[#E96812] text-white text-[11px] font-bold uppercase tracking-wider py-3.5 px-3 rounded-lg transition-colors"
        >
          <FiMessageCircle size={16} />
          Quick Order
        </motion.button>

        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddToCart}
          className={`flex-1 flex items-center justify-center gap-2 text-white text-[11px] font-bold uppercase tracking-wider py-3.5 px-3 rounded-lg transition-colors ${
            isAdded
              ? 'bg-green-600'
              : 'bg-black hover:bg-[#FF7518]'
          }`}
        >
          {isAdded ? <FiCheck size={16} /> : <BiShoppingBag size={16} />}
          {isAdded ? 'Added' : 'Add To Cart'}
        </motion.button>
      </div>

      <div className="grid grid-cols-3 gap-2 border-t border-gray-200 pt-5">
        <div className="flex items-center gap-2">
          <FiTruck className="text-[#FF7518] shrink-0" size={16} />
          <div>
            <p className="text-[9px] font-bold">Fast Delivery</p>
            <p className="text-[9px] text-gray-400 mt-0.5">Across India</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <FiShield className="text-[#FF7518] shrink-0" size={16} />
          <div>
            <p className="text-[9px] font-bold">Quality Assured</p>
            <p className="text-[9px] text-gray-400 mt-0.5">Quality checked</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <FiRefreshCw className="text-[#FF7518] shrink-0" size={16} />
          <div>
            <p className="text-[9px] font-bold">Easy Support</p>
            <p className="text-[9px] text-gray-400 mt-0.5">Customer care</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductInformation
