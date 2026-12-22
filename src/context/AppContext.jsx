
'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from 'react'

import { products } from '@/data/data'

const AppContext = createContext(null)

const initialState = {
  cartItems: [],
  wishlist: [],
}

const getCartItemId = (item) =>
  item.cartItemId || `${item.id}-${item.size || 'default'}`

const appReducer = (state, action) => {
  switch (action.type) {
    case 'LOAD_DATA':
      return {
        cartItems: action.payload.cartItems,
        wishlist: action.payload.wishlist,
      }

    case 'ADD_TO_CART': {
      const existingItem = state.cartItems.find(
        (item) => getCartItemId(item) === action.payload.cartItemId
      )

      if (existingItem) {
        return {
          ...state,
          cartItems: state.cartItems.map((item) =>
            getCartItemId(item) === action.payload.cartItemId
              ? {
                  ...item,
                  quantity: item.quantity + action.payload.quantity,
                }
              : item
          ),
        }
      }

      return {
        ...state,
        cartItems: [...state.cartItems, action.payload],
      }
    }

    case 'UPDATE_QUANTITY':
      return {
        ...state,
        cartItems: state.cartItems
          .map((item) =>
            getCartItemId(item) === action.payload.cartItemId
              ? {
                  ...item,
                  quantity: Math.max(1, Number(action.payload.quantity) || 1),
                }
              : item
          ),
      }

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cartItems: state.cartItems.filter(
          (item) => getCartItemId(item) !== action.payload
        ),
      }

    case 'CLEAR_CART':
      return {
        ...state,
        cartItems: [],
      }

    case 'ADD_TO_WISHLIST': {
      const exists = state.wishlist.some(
        (item) => String(item.id) === String(action.payload.id)
      )

      if (exists) return state

      return {
        ...state,
        wishlist: [...state.wishlist, action.payload],
      }
    }

    case 'REMOVE_FROM_WISHLIST':
      return {
        ...state,
        wishlist: state.wishlist.filter(
          (item) => String(item.id) !== String(action.payload)
        ),
      }

    case 'CLEAR_WISHLIST':
      return {
        ...state,
        wishlist: [],
      }

    default:
      return state
  }
}

export const AppContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState)
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem('profuel-cart') || '[]'
      )

      const savedWishlist = JSON.parse(
        localStorage.getItem('profuel-wishlist') || '[]'
      )

      const cartItems = Array.isArray(savedCart)
        ? savedCart
            .map((item) => {
              const product = products.find(
                (product) => String(product.id) === String(item.id)
              )

              if (!product) return null

              const selectedSize = product.sizes?.find(
                (size) => size.label === item.size
              )

              return {
                ...product,
                ...item,
                image: item.image || product.image,
                name: product.name,
                category: product.category,
                categoryLabel: product.categoryLabel,
                price: Number(
                  selectedSize?.price ?? item.price ?? product.sizes?.[0]?.price ?? 0
                ),
                size: item.size || 'Standard',
                quantity: Math.max(1, Number(item.quantity) || 1),
                cartItemId: getCartItemId(item),
              }
            })
            .filter(Boolean)
        : []

      const wishlist = Array.isArray(savedWishlist)
        ? savedWishlist
            .map((item) => {
              const product = products.find(
                (product) => String(product.id) === String(item.id)
              )

              return product
                ? {
                    ...product,
                    ...item,
                    image: item.image || product.image,
                    name: product.name,
                  }
                : null
            })
            .filter(Boolean)
        : []

      dispatch({
        type: 'LOAD_DATA',
        payload: { cartItems, wishlist },
      })
    } catch (error) {
      dispatch({
        type: 'LOAD_DATA',
        payload: {
          cartItems: [],
          wishlist: [],
        },
      })
    } finally {
      setIsInitialized(true)
    }
  }, [])

  useEffect(() => {
    if (!isInitialized) return

    try {
      localStorage.setItem(
        'profuel-cart',
        JSON.stringify(state.cartItems)
      )

      localStorage.setItem(
        'profuel-wishlist',
        JSON.stringify(state.wishlist)
      )
    } catch (error) {
      console.error('Unable to save shopping data:', error)
    }
  }, [state.cartItems, state.wishlist, isInitialized])

  const addToCart = useCallback((product, size, quantity = 1) => {
    if (!product) return

    const selectedSize = product.sizes?.find(
      (item) => item.label === size
    )

    const normalizedSize = selectedSize?.label || size || 'Standard'

    const cartItem = {
      ...product,
      image: product.image,
      size: normalizedSize,
      price: Number(
        selectedSize?.price ?? product.sizes?.[0]?.price ?? 0
      ),
      quantity: Math.max(1, Number(quantity) || 1),
      cartItemId: `${product.id}-${normalizedSize}`,
    }

    dispatch({
      type: 'ADD_TO_CART',
      payload: cartItem,
    })
  }, [])

  const updateQuantity = useCallback((cartItemId, quantity) => {
    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: { cartItemId, quantity },
    })
  }, [])

  const removeFromCart = useCallback((cartItemId) => {
    dispatch({
      type: 'REMOVE_FROM_CART',
      payload: cartItemId,
    })
  }, [])

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' })
  }, [])

  const addToWishlist = useCallback((product) => {
    if (!product) return

    dispatch({
      type: 'ADD_TO_WISHLIST',
      payload: product,
    })
  }, [])

  const removeFromWishlist = useCallback((productId) => {
    dispatch({
      type: 'REMOVE_FROM_WISHLIST',
      payload: productId,
    })
  }, [])

  const clearWishlist = useCallback(() => {
    dispatch({ type: 'CLEAR_WISHLIST' })
  }, [])

  const isWishlisted = useCallback(
    (productId) =>
      state.wishlist.some(
        (item) => String(item.id) === String(productId)
      ),
    [state.wishlist]
  )

  const cartCount = useMemo(
    () =>
      state.cartItems.reduce(
        (total, item) => total + (Number(item.quantity) || 0),
        0
      ),
    [state.cartItems]
  )

  const cartTotal = useMemo(
    () =>
      state.cartItems.reduce(
        (total, item) =>
          total +
          (Number(item.price) || 0) * (Number(item.quantity) || 0),
        0
      ),
    [state.cartItems]
  )

  const contextValue = useMemo(
    () => ({
      products,
      cartItems: state.cartItems,
      wishlist: state.wishlist,
      cartCount,
      cartTotal,
      isInitialized,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      addToWishlist,
      removeFromWishlist,
      clearWishlist,
      isWishlisted,
    }),
    [
      state.cartItems,
      state.wishlist,
      cartCount,
      cartTotal,
      isInitialized,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      addToWishlist,
      removeFromWishlist,
      clearWishlist,
      isWishlisted,
    ]
  )

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
  const context = useContext(AppContext)

  if (!context) {
    throw new Error(
      'useAppContext must be used inside AppContextProvider'
    )
  }

  return context
}
