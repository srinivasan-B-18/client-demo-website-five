
import { img } from '@/assets/assets'

export const products = [
  {
    id: 1,
    name: 'Premium Whey Protein',
    category: 'Protein Supplement',
    categoryLabel: 'PROTEIN',
    subtitle: 'Daily Muscle Recovery',
    description:
      'A whey protein supplement designed to support your daily protein intake, muscle recovery and fitness goals.',
    image: img.p_1,
    sizes: [
      { label: '1 KG', price: 1499 },
      { label: '2 KG', price: 2499 },
      { label: '4 KG', price: 4499 },
    ],
    featured: true,
  },
  {
    id: 2,
    name: 'Creatine Monohydrate',
    category: 'Performance Supplement',
    categoryLabel: 'STRENGTH',
    subtitle: 'Strength & Power Support',
    description:
      'Creatine monohydrate is a popular sports nutrition supplement used to support strength, power and high-intensity exercise performance.',
    image: img.p_2,
    sizes: [
      { label: '250 G', price: 999 },
    ],
    featured: true,
  },
  {
    id: 3,
    name: 'Mass Gainer',
    category: 'Weight Gain Supplement',
    categoryLabel: 'MASS GAINER',
    subtitle: 'Calorie & Nutrition Support',
    description:
      'A calorie-rich nutrition supplement designed to help increase daily calorie intake alongside a balanced diet and strength-training routine.',
    image: img.p_4,
    sizes: [
      { label: '1 KG', price: 1899 },
    ],
    featured: true,
  },
  {
    id: 4,
    name: 'Pre Workout',
    category: 'Workout Supplement',
    categoryLabel: 'PRE WORKOUT',
    subtitle: 'Pre-Training Support',
    description:
      'A pre-workout supplement designed to complement your training routine. Check the product label for its ingredients, serving size and usage instructions.',
    image: img.p_11,
    sizes: [
      { label: '250 G', price: 1299 },
    ],
    featured: true,
  },
]

export const getProductById = (id) =>
  products.find((product) => String(product.id) === String(id))

export const getProductStartingPrice = (product) =>
  Math.min(...product.sizes.map((size) => size.price))

export const getProductStartingSize = (product) =>
  product.sizes.find(
    (size) => size.price === getProductStartingPrice(product)
  )
