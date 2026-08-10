import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Loader from './Loader'
import { useNavigate } from 'react-router-dom';
function Products() {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchData = async () => {
    setLoading(true)
    const response = await axios("https://fakestoreapi.com/products");
    setProducts(response.data)
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [])

  if (loading) {
    return <Loader className="pt-30" />
  }

  return (
    <div className="h-fit bg-blue-300 grid  lg:grid-cols-4 max-[700px]:grid-cols-2 sm:grid-cols-3 gap-4 p-6">
      {/* <Loader /> */}

      {products.map((item) => {
        return (
          <ProductCard key={item.id} item={item} />
        );
      })}
    </div>
  );
}

const ProductCard = ({ item }) => {

  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/products/${item.id}`)}
      key={item.id}
      className="bg-gray-700 rounded-lg border-2 border-blue-300 hover:border-2 hover:border-red-500 transition-all ease-out duration-200"
    >
      {/* image */}
      <img
        className="aspect-square object-contain p-4 hover:scale-110 transition-all ease-out duration-200"
        src={item.image}
        alt=""
      />

      {/* details */}
      <div className="p-4 leading-8">
        {/* title */}
        <h1 className="text-xl font-medium line-clamp-2">{item.title}</h1>

        {/* price */}
        <p className="text-white/70 font-medium">${item.price}</p>

        {/* rating */}
        <h3 className="text-white/80 font-medium text-xs">
          <span className=' bg-green-600 px-1.5 py-0.5 rounded'>⭐{item.rating.rate}</span> - ({item.rating.count}{" "}
          reviews)
        </h3>
      </div>
    </div>
  )
}

export default Products
