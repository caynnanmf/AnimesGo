import React, { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { FaBars, FaTimes } from 'react-icons/fa'

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="w-full bg-[#0d0d0d] text-white shadow-md">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex items-center gap-20">
            <a href="/" className="font-bold text-xl">
              AnimesGo
            </a>
            {/* Desktop Menu */}
            <div className="hidden sm:flex gap-8 items-center">
              <input type="text" className='bg-[#212121] py-2 px-3 rounded-xl' placeholder='Pesquise seu anime...' />
              <a href="#" className="hover:underline">Home</a>
              <a href="#" className="hover:underline">Novos Animes</a>
              <a href="#" className="hover:underline">Categorias</a>
              <a href="#" className='hover:underline'>Popular</a>
            </div>
          </div>

          {/* User / Mobile */}
          <div className="flex items-center gap-4">
            {/* Mobile menu button */}
            <button
              className="sm:hidden p-2 rounded-md hover:bg-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>

            {/* User dropdown */}
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 focus:outline-none"
                >
                  <img
                    src={user.avatar} // avatar mock
                    alt="Avatar"
                    className="w-10 h-10 rounded-full border-2 border-white"
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-md shadow-lg overflow-hidden z-50">
                    <div className="px-4 py-2 border-b text-sm">
                      <div className="font-semibold">{user.name}</div>
                      <div className="text-xs text-gray-500">{user.email}</div>
                    </div>
                    <a
                      href="#"
                      className="block px-4 py-2 hover:bg-gray-100 text-sm"
                    >
                      Perfil
                    </a>
                    <button
                      onClick={logout}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <a
                href="/auth/login"
                className="px-3 py-1 rounded-md bg-blue-600 hover:bg-blue-700 text-sm"
              >
                Login
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden px-2 pt-2 pb-3 space-y-1">
          <a href="#" className="block px-3 py-2 rounded-md hover:bg-gray-700">Home</a>
          <a href="#" className="block px-3 py-2 rounded-md hover:bg-gray-700">Produtos</a>
          <a href="#" className="block px-3 py-2 rounded-md hover:bg-gray-700">Categorias</a>
        </div>
      )}
    </nav>
  )
}
