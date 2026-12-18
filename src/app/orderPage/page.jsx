import OrderFooter from '@/components/order-page/OrderFooter'
import OrderHeader from '@/components/order-page/OrderHeader'
import OrderMain from '@/components/order-page/OrderMain'
import React from 'react'

const page = () => {
  return (
    <>
      <OrderHeader />
      <OrderMain />
      <OrderFooter />
    </>
  )
}

export default page
