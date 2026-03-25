import { useEffect, useState } from 'react'
import { getProducts } from '../services/productService'
import ProductCard from '../components/ProductCard'

function Products() {
  const [products, setProducts] = useState([])

  // 🟢 حالات إضافية
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // 🔌 FETCH
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true) // يبدأ التحميل
        setError(null) // يمسح أي خطأ قديم

        const data = await getProducts()
        setProducts(data)
      } catch (err) {
        setError('Failed to load products') // في حال فشل API
      } finally {
        setLoading(false) // ينتهي التحميل
      }
    }

    fetchData()
  }, [])

  // 🔍 Filter
  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  )

  // ⏳ عرض Loading
  if (loading) {
    return <p className='text-center mt-10'>Loading...</p>
  }

  // ❌ عرض Error
  if (error) {
    return <p className='text-red-500 text-center mt-10'>{error}</p>
  }

  // 🟢 العرض الطبيعي
  return (
    <div>
      <h1 className='text-2xl mb-5'>Products</h1>

      {/* Search */}
      <input
        type='text'
        placeholder='Search products...'
        className='border font-light p-2 w-full mb-5 rounded-lg shadow-slate-200 shadow-sm hover:shadow-slate-400 transition-all ease-in-out'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Grid */}
      <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
        {filteredProducts.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  )
}

export default Products
