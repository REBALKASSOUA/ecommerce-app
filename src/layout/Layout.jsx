import Navbar from './Navbar'

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main className='pt-20 max-w-6xl mx-auto px-4 bg-white dark:bg-gray-800 min-h-screen text-black dark:text-white'>
        {children}
      </main>
    </>
  )
}

export default Layout
