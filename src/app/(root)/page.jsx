import Banner from '@/components/home-page/Banner'
import BestSellers from '@/components/home-page/Bestsellers'
import Categories from '@/components/home-page/Categories'
import Category from '@/components/home-page/Categories'
import Features from '@/components/home-page/Features'
import Freeshipping from '@/components/home-page/Freeshipping'
import SummerSale from '@/components/home-page/Summersale'
import React from 'react'

const page = () => {
  return (
   <>
   <Banner/>
    <Freeshipping/>
    <Categories/>
    <BestSellers />
    <SummerSale/>
    <Features/>
   </>
  )
}

export default page
