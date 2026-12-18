
import Footer from '@/components/home-page/Footer'
import Header from '@/components/home-page/Header'
import React from 'react'

const layout = ({children}) => {
  return (
    <>
      <Header />
  {children}
   <Footer />
    </>
  )
}

export default layout
