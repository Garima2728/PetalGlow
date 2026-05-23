import React, { useState } from 'react'
import './LogIn.css'
import { useNavigate } from 'react-router-dom'
import { login } from '../api'

const LogIn = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await login(email, password)
      alert('Signed in successfully!')
      navigate('/')
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <>

  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Montserrat:wght@300;400;600&family=Cormorant+Garamond:wght@400;600&family=Didot&display=swap" rel="stylesheet" />

    <div>
  {/* Announcement Bar */}
  <div className="bg-black text-white text-sm py-2 px-4 flex justify-between items-center">
    <div className="flex space-x-4">
      <span>Free shipping on orders over ₹500</span>
      <span>|</span>
      <span>New customers get 15% off</span>
    </div>
    <div className="hidden md:flex space-x-4">
      <a href="#" className="hover:text-pink-200 transition">Store Locator</a>
      <a href="#" className="hover:text-pink-200 transition">Customer Care</a>
      <a href="#" className="hover:text-pink-200 transition">Sustainability</a>
    </div>
  </div>
  {/* Main Navigation */}
  <header className="sticky top-0 z-50 bg-white bg-opacity-90 backdrop-blur-sm border-b border-gray-100">
    <div className="container mx-auto px-4 py-4">
      <div className="flex justify-between items-center">
        {/* Left Navigation */}
        <nav className="hidden lg:flex space-x-8">
          <a href="#" className="font-cormorant text-lg hover:text-pink-500 transition">Skincare</a>
          <a href="#" className="font-cormorant text-lg hover:text-pink-500 transition">Makeup</a>
          <a href="#" className="font-cormorant text-lg hover:text-pink-500 transition">Fragrance</a>
        </nav>
        {/* Logo */}
        <div className="flex-1 flex justify-center lg:justify-center">
          <a href="#" className="font-playfair text-3xl font-bold tracking-wider">
            <span className="text-pink-500">PETAL</span><span className="text-gray-800">GLOW</span>
          </a>
        </div>
        {/* Right Navigation */}
        <div className="flex items-center space-x-6">
          <div className="hidden lg:flex space-x-6">
            <a href="#" className="font-cormorant text-lg hover:text-pink-500 transition">Wellness</a>
            <a href="#" className="font-cormorant text-lg hover:text-pink-500 transition">About</a>
          </div>
          <div className="flex items-center space-x-4">
            <button className="hover:text-pink-500 transition">
              <i className="fas fa-search text-lg" />
            </button>
            <button className="hover:text-pink-500 transition">
              <i className="fas fa-user text-lg" />
            </button>
            <button className="hover:text-pink-500 transition relative">
              <i className="fas fa-shopping-bag text-lg" />
              <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </header>
  {/* Login Section */}
  <section className="login-gradient min-h-screen py-16 flex items-center">
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row bg-white rounded-xl overflow-hidden login-card">
        {/* Login Form */}
        <div className="md:w-1/2 p-8 md:p-12">
          <h2 className="font-playfair text-3xl mb-6">Welcome Back</h2>
          <p className="text-gray-600 mb-8">Sign in to access your account, wishlist, and order history.</p>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="input-field w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition" placeholder="your@email.com" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                <a href="#" className="text-sm text-pink-500 hover:text-pink-600">Forgot password?</a>
              </div>
              <div className="relative">
                <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="input-field w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition" placeholder="••••••••" />
                <span className="toggle-password absolute right-3 top-3 text-gray-400">
                  <i className="far fa-eye" />
                </span>
              </div>
            </div>
            <div className="flex items-center">
              <input type="checkbox" id="remember" className="h-4 w-4 text-pink-500 focus:ring-pink-500 border-gray-300 rounded" />
              <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                Remember me
              </label>
            </div>
            <button type="submit" className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-full font-medium transition transform hover:scale-105">
              Sign In
            </button>
          </form>
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">
                Or continue with
              </span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <a href="#" className="social-btn bg-white border border-gray-300 rounded-lg py-2 flex items-center justify-center text-gray-700 hover:border-pink-500 hover:text-pink-500 transition">
              <i className="fab fa-google text-lg" />
            </a>
            <a href="#" className="social-btn bg-white border border-gray-300 rounded-lg py-2 flex items-center justify-center text-gray-700 hover:border-pink-500 hover:text-pink-500 transition">
              <i className="fab fa-facebook-f text-lg" />
            </a>
            <a href="#" className="social-btn bg-white border border-gray-300 rounded-lg py-2 flex items-center justify-center text-gray-700 hover:border-pink-500 hover:text-pink-500 transition">
              <i className="fab fa-apple text-lg" />
            </a>
          </div>
        </div>
        {/* Sign Up Section */}
        <div className="md:w-1/2 bg-gray-50 p-8 md:p-12 flex flex-col justify-center">
          <div className="text-center mb-8">
            <div className="floating inline-block mb-6">
              <img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1287&q=80" alt="PetalGlow Products" className="rounded-lg w-full max-w-xs mx-auto" />
            </div>
            <h3 className="font-playfair text-2xl mb-2">New to PetalGlow?</h3>
            <p className="text-gray-600 mb-6">Create an account to enjoy these benefits:</p>
            <ul className="space-y-2 text-gray-700 text-left max-w-xs mx-auto">
              <li className="flex items-center">
                <i className="fas fa-check text-pink-500 mr-2" />
                <span>Faster checkout</span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-check text-pink-500 mr-2" />
                <span>Order history</span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-check text-pink-500 mr-2" />
                <span>Wishlist saving</span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-check text-pink-500 mr-2" />
                <span>Exclusive offers</span>
              </li>
            </ul>
          </div>
          <a href="#" className="w-full border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white py-3 rounded-full font-medium text-center transition">
            Create Account
          </a>
        </div>
      </div>
    </div>
  </section>
  {/* Footer */}
  <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
        <div className="lg:col-span-2">
          <h3 className="font-playfair text-2xl text-white mb-4">
            <span className="text-pink-500">PETAL</span><span className="text-white">GLOW</span>
          </h3>
          <p className="mb-4">
            Luxury beauty and wellness products curated for your unique glow. Discover your perfect routine with our expert recommendations.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-pink-500 transition">
              <i className="fab fa-facebook-f" />
            </a>
            <a href="#" className="text-gray-400 hover:text-pink-500 transition">
              <i className="fab fa-instagram" />
            </a>
            <a href="#" className="text-gray-400 hover:text-pink-500 transition">
              <i className="fab fa-twitter" />
            </a>
            <a href="#" className="text-gray-400 hover:text-pink-500 transition">
              <i className="fab fa-pinterest-p" />
            </a>
            <a href="#" className="text-gray-400 hover:text-pink-500 transition">
              <i className="fab fa-youtube" />
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-medium text-white mb-4">Shop</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-pink-500 transition">Skincare</a></li>
            <li><a href="#" className="hover:text-pink-500 transition">Makeup</a></li>
            <li><a href="#" className="hover:text-pink-500 transition">Fragrance</a></li>
            <li><a href="#" className="hover:text-pink-500 transition">Wellness</a></li>
            <li><a href="#" className="hover:text-pink-500 transition">New Arrivals</a></li>
            <li><a href="#" className="hover:text-pink-500 transition">Best Sellers</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium text-white mb-4">About</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-pink-500 transition">Our Story</a></li>
            <li><a href="#" className="hover:text-pink-500 transition">Sustainability</a></li>
            <li><a href="#" className="hover:text-pink-500 transition">Press</a></li>
            <li><a href="#" className="hover:text-pink-500 transition">Careers</a></li>
            <li><a href="#" className="hover:text-pink-500 transition">Blog</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium text-white mb-4">Help</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-pink-500 transition">Customer Service</a></li>
            <li><a href="#" className="hover:text-pink-500 transition">Shipping &amp; Returns</a></li>
            <li><a href="#" className="hover:text-pink-500 transition">Store Locator</a></li>
            <li><a href="#" className="hover:text-pink-500 transition">FAQ</a></li>
            <li><a href="#" className="hover:text-pink-500 transition">Contact Us</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
        <div className="text-sm text-gray-500 mb-4 md:mb-0">
          © 2023 PetalGlow. All rights reserved.
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <a href="#" className="hover:text-pink-500 transition">Privacy Policy</a>
          <a href="#" className="hover:text-pink-500 transition">Terms of Service</a>
          <a href="#" className="hover:text-pink-500 transition">Accessibility</a>
          <a href="#" className="hover:text-pink-500 transition">Do Not Sell My Information</a>
        </div>
      </div>
    </div>
  </footer>
</div>

    </>
  )
}

export default LogIn
