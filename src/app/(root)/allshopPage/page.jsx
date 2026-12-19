import AllShop from '@/components/AllShop/AllShop'
import React from 'react'

const page = async ({ searchParams }) => {
  const { category } = await searchParams
  return (
    <>
      <AllShop initialCategory={category} />
    </>
  )
}

export default page
