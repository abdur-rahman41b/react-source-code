import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'

function Products() {

  const products = useSelector(state => state.productReducer.products)

  return (
    <div>
      {JSON.stringify(products)}
    </div>
  )
}

export default Products
