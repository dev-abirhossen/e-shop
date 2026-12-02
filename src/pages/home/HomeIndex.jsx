import React from 'react'
import Hero from '../../components/sections/home/hero'
import Featured from '../../components/sections/home/Featured'
import NewProducts from '../../components/sections/home/NewProducts'
import BestSeller from '../../components/sections/home/BestSeller'
import FaqSection from '../../components/sections/home/FaqSection'

const HomeIndex = () => {
  return (
    <>
        <Hero/>
        <Featured />
        <NewProducts />
        <BestSeller />
        <FaqSection />
    </>
  )
}

export default HomeIndex