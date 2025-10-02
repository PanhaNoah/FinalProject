import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="navbar bg-gradient-to-r from-purple-500 via-pink-400 to-red-400 shadow-lg flex justify-between items-center px-6">
      
      {/* Left */}
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost text-xl text-white drop-shadow-lg hover:bg-pink-500 hover:text-yellow-200 transition">
          Clothes Store
        </Link>
      </div>

      {/* Center */}
      <div className="flex flex-1 justify-center">
        <ul className="flex gap-10">
          <li>
            <Link to="/" className="text-white font-semibold hover:text-yellow-200 transition">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className="text-white font-semibold hover:text-yellow-200 transition">
              About
            </Link>
          </li>
          <li>
            <Link to="/blog" className="text-white font-semibold hover:text-yellow-200 transition">
              Blog
            </Link>
          </li>
          <li>
            <Link to="/contact" className="text-white font-semibold hover:text-yellow-200 transition">
              Contact
            </Link>
          </li>
        </ul>
      </div>

      {/* Right */}
      <div className="flex-1 flex justify-end pe-5">
        <button
          type="button"
          className="btn bg-yellow-300 text-purple-700 font-bold rounded-[10px] border-none shadow hover:bg-yellow-400 transition"
        >
          Button
        </button>
      </div>
    </div>
  )
}
export default Navbar