
import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import ProductImages from '@/components/product/ProductImages'
import ProductInformation from '@/components/product/ProductInformation'
import { getProductById } from '@/data/data'

const ProductContent = async ({ params }) => {
  const { id } = await params
  const product = getProductById(id)

  if (!product) {
    notFound()
  }

  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 xl:gap-24">

      <div className="w-full lg:sticky lg:top-28">
        <div className="rounded-2xl bg-[#F7F7F7] p-4 sm:rounded-3xl sm:p-7 lg:p-9">
          <ProductImages product={product} />
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            ['PREMIUM', 'Quality'],
            ['QUALITY', 'Focused'],
            ['TRUSTED', 'Nutrition'],
          ].map(([title, subtitle]) => (
            <div key={title} className="rounded-xl bg-[#F7F7F7] p-3 text-center">
              <p className="text-[10px] font-bold text-[#171717] sm:text-xs">
                {title}
              </p>
              <p className="mt-1 text-[9px] text-gray-400">
                {subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full lg:pt-4">
        <ProductInformation product={product} />
      </div>

    </div>
  )
}

const ProductPage = ({ params }) => {
  return (
    <main className="min-h-screen bg-white text-[#171717]">
      <section className="mx-auto max-w-[1400px] px-5 pb-20 pt-28 sm:px-8 lg:px-12 lg:pt-36">
        <Suspense
          fallback={
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
              <div className="aspect-square animate-pulse rounded-3xl bg-gray-100" />
              <div className="h-96 animate-pulse rounded-3xl bg-gray-100" />
            </div>
          }
        >
          <ProductContent params={params} />
        </Suspense>
      </section>
    </main>
  )
}

export default ProductPage