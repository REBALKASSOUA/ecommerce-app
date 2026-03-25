import { Routes, Route } from 'react-router-dom'
import Layout from './layout/Layout'
import Products from './pages/Products'
import Cart from './pages/Cart'
import ProductDetails from './pages/ProductDetails'

function Home() {
  return (
    <div className='space-y-10'>
      {/* Hero */}
      <section className='relative bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-28 text-center overflow-hidden rounded-xl'>
        <h1 className='text-4xl font-bold mb-4'>Welcome to Our Store</h1>
        <p className='text-lg text-gray-300 mb-8'>
          Discover the best products at unbeatable prices
        </p>
        <a
          href='/products'
          className='bg-white text-black px-8 py-3 rounded-full font-semibold hover:px-9 transition-all ease-in-out'
        >
          Shop Now
        </a>
      </section>

      {/* Featured */}
      <section>
        <h2 className='text-2xl font-bold mb-6'>Featured Products</h2>
        <Products limit={4} />
      </section>

      {/* Why us */}
      <h1 className='text-2xl font-bold pt-12'>Whu US?</h1>
      <section className='grid md:grid-cols-3 gap-8 text-center pb-8'>
        <div>
          <h3 className='text-3xl'>🚚 Fast Delivery</h3>
          <p>Get your products quickly</p>
        </div>
        <div>
          <h3 className='text-3xl'>🔒 Secure Payment</h3>
          <p>Your data is safe</p>
        </div>
        <div>
          <h3 className='text-3xl'>💎 Best Quality</h3>
          <p>Top quality guaranteed</p>
        </div>
      </section>

      {/* CTA */}
      <section className='bg-gradient-to-r from-black to-gray-800 text-white py-16 text-center rounded-2xl'>
        <h2 className='text-3xl font-bold mb-12'>
          Ready to upgrade your shopping experience?
        </h2>

        <a
          href='/products'
          className='bg-white text-black px-8 py-3 rounded-full font-semibold hover:scale-105 transition'
        >
          Browse Products
        </a>
      </section>
    </div>
  )
}

function App() {
  return (
    <Layout>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/products' element={<Products />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/products/:id' element={<ProductDetails />} />
      </Routes>
    </Layout>
  )
}

export default App
