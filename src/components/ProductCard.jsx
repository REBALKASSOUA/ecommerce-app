import { Link } from 'react-router-dom'
import { useCart } from '../store/CartContext'

function ProductCard({ product }) {
  const { cart, addToCart } = useCart()

  const itemInCart = cart.find((item) => item.id === product.id)
  const quantity = itemInCart ? itemInCart.quantity : 0

  return (
    <div className='border rounded-2xl p-4 shadow-sm hover:shadow-xl bg-white dark:bg-gray-900 hover:scale-105 transition duration-300 flex flex-col'>
      <Link to={`/products/${product.id}`}>
        <img
          src={product.thumbnail}
          alt={product.title}
          className='w-auto h-40 mx-auto object-cover rounded-lg'
        />

        <h2 className='mt-3 font-semibold'>{product.title}</h2>
      </Link>

      <p className='text-gray-500 text-sm'>{product.description}</p>

      <div className='flex justify-between items-center mt-auto mb-4'>
        <span className='font-bold text-lg text-black dark:text-white'>
          ${product.price}
        </span>

        <button
          onClick={() => addToCart(product)}
          className='relative bg-black text-white px-4 py-1 rounded dark:bg-gray-500'
        >
          Add
          {quantity > 0 && (
            <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full'>
              {quantity}
            </span>
          )}
        </button>
      </div>
    </div>
  )
}

export default ProductCard
