import CalculationPart from '@/components/cart-page/CalculationPart'
import CartHeader from '@/components/cart-page/CartHeader'
import ViewAll from '@/components/cart-page/ViewAll'
import React from 'react'

const page = () => {
  return (
    <>
    <CartHeader />
    <CalculationPart />
    <ViewAll />
    </>
  )
}

export default page
