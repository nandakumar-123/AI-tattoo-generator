import { Link } from "react-router-dom"

const Header = () => {
  return (
    <header className='border-b bg-white/70 backdrop-blur'>
      <div className='max-w-6xl mx-auto px-6 py-6 flex items-center justify-between'>
        <div className='font-extrabold text-lg'>
            <Link to="/">Tattoo <span className='text-indigo-600'>Studio</span></Link>
        </div>
        <div className='text-sm'>
            By Store
        </div>
      </div>
    </header>
  )
}

export default Header
