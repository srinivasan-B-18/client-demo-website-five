import Banner from '@/components/home/Banner'
import BestSeller from '@/components/home/BestSeller'
import Category from '@/components/home/Category'
import WhyChoose from '@/components/home/WhyChoose'
import React from 'react'

const page = () => {
  return (
    <div>
      <Banner/>
      <Category/>
      <BestSeller/>
      <WhyChoose/>
    </div>
  )
}

export default page