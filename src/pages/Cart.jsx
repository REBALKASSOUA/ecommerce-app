import { useCart } from '../store/CartContext'

function Cart() {
  const { cart, removeFromCart, updateQuantity } = useCart()

  const total = (cart || []).reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )
  return (
    <div>
    
      <div className='flex justify-start gap-4 mt-12'>
        {/* Cart icon + title */}
        <svg
          xmlns='http://www.w3.org/2000/svg'
          className='h-12 w-12 text-black dark:text-white mb-12'
          fill='none'
          viewBox='0 0 24 24'
          stroke='currentColor'
          strokeWidth={2}
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.35 2.7a1 1 0 00.9 1.3h12.9M7 13h10m-6 8a1 1 0 11-2 0 1 1 0 012 0zm8 0a1 1 0 11-2 0 1 1 0 012 0z'
          />
        </svg>
        <h1 className='text-4xl font-bold'>Cart</h1>
      </div>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            className='flex justify-between items-center border-b flex-row'
          >
            <div className='flex justify-between items-center border-b py-3 gap-4'>
              <img
                src={item.thumbnail}
                alt={item.title}
                className='w-16 h-16 object-cover rounded'
              />

              <h2>{item.title}</h2>

              <p className='font-semibold text-green-800 dark:text-green-200'>
                ${item.price}
              </p>
            </div>

            <input
              type='number'
              min='1'
              value={item.quantity}
              onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
              className='w-16 border text-center rounded-lg py-1 shadow-md mr-64 max-sm:me-12 ml-auto dark:text-black'
            />

            <button
              onClick={() => removeFromCart(item.id)}
              className='text-white px-6 py-1 rounded-lg bg-red-500 hover:shadow-md'
            >
              Remove
            </button>
          </div>
        ))
      )}
      <h2 className='mt-5 font-bold text-xl bg-gray-100 rounded-lg p-4 dark:text-black'>
        Total: ${total.toFixed(2)}
      </h2>
    </div>
  )
}

export default Cart
