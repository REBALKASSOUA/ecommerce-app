import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await axios.get(`https://dummyjson.com/products/${id}`)
      setProduct(res.data)
    }

    fetchProduct()
  }, [id])

  if (!product) return <p>Loading...</p>

  return (
    <div className='max-w-4xl mx-auto'>
      <img
        src={product.thumbnail}
        alt={product.title}
        className=' h-80 object-cover rounded-lg'
      />

      <h1 className='text-2xl font-bold mt-5'>{product.title}</h1>

      <p className='text-gray-600 mt-3'>{product.description}</p>

      <div className='mt-4 text-xl font-bold'>${product.price}</div>
    </div>
  )
}

export default ProductDetails
