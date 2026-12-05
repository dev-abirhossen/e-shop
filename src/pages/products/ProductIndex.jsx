import React, { useState } from 'react'
import Catagory from '../../components/sections/product/Catagory'
import ProductsContent from '../../components/sections/product/ProductsContent'

const ProductIndex = () => {
  const [viewMode, setViewMode] = useState('grid')

  return (
    <>
        <Catagory viewMode={viewMode} onViewModeChange={setViewMode} />
        <ProductsContent viewMode={viewMode} />
    </>
  )
}

export default ProductIndex