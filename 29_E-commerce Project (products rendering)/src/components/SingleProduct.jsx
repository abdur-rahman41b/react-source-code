import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loader from './Loader'
import axios from 'axios'



function SingleProduct() {

  const { id } = useParams()
  const [product, setProduct] = useState({})
  const [loading, setLoading] = useState(false)

  const fetchData = async () => {
    setLoading(true)
    const response = await axios(`https://fakestoreapi.com/products/${id}`);
    setProduct(response.data)
    setLoading(false)
  }
  console.log(product)

  useEffect(() => {
    fetchData()
  }, [])

  if (loading) {
    return <Loader className="pt-30" />
  }

  return (
    <div className='bg-neutral-800 h-fit flex gap-10 p-8 pt-20'>
      <img className='aspect-square object-contain' src={product.image} alt="img" />

      <div className='leading-8'>
        <h1 className='max-[800px]:text-xl text-3xl font-bold'>{product.title}</h1>
        <p>{product.category}</p>
        <p><span>Rating: ⭐{product?.rating?.rate}</span> - <span className='text-sm text-orange-600'>{product?.rating?.count} reviews</span></p>
        <h2 className='max-[800px]:text-lg text-xl font-medium text-orange-500'>${product.price}</h2>
        <p className='max-[800px]:text-sm text-lg font-medium'>{product.description}</p>
      </div>
    </div>
  )
}

export default SingleProduct
