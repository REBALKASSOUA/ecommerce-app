import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import useDarkMode from '../hooks/useDarkMode'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const linkStyle = ({ isActive }) =>
    isActive ? 'text-black font-semibold' : 'text-gray-500 hover:text-black'

  const [darkMode, setDarkMode] = useDarkMode()

  return (
    <nav className='bg-white shadow-md fixed w-full top-0 z-50'>
      <div className='max-w-6xl mx-auto px-4 py-3 flex justify-between items-center'>
        <h1 className='text-xl font-bold'>Shop</h1>

        {/* Desktop */}
        <div className='hidden md:flex gap-6'>
          <NavLink to='/' className={linkStyle}>
            Home
          </NavLink>
          <NavLink to='/products' className={linkStyle}>
            Products
          </NavLink>
          <NavLink to='/cart' className={linkStyle}>
            Cart
          </NavLink>
        </div>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className='ml-4 px-3 py-1 border rounded hover:shadow-md'
        >
          {darkMode ? '☀️' : '🌙'}
        </button>

        {/* Mobile Button */}
        <button className='md:hidden' onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className='md:hidden bg-white px-4 pb-4 flex flex-col gap-3'>
          <NavLink
            to='/'
            className={linkStyle}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to='/products'
            className={linkStyle}
            onClick={() => setMenuOpen(false)}
          >
            Products
          </NavLink>
          <NavLink
            to='/cart'
            className={linkStyle}
            onClick={() => setMenuOpen(false)}
          >
            Cart
          </NavLink>
        </div>
      )}
    </nav>
  )
}

export default Navbar
