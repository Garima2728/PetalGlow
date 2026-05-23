import React from 'react'
import { Link } from 'react-router-dom'
import './Cart.css'
const Cart = () => {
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
  {/* Mobile Menu Button */}
  <div className="lg:hidden fixed bottom-6 right-6 z-50">
    <button className="bg-pink-500 text-white rounded-full p-4 shadow-lg hover:bg-pink-600 transition transform hover:scale-110">
      <i className="fas fa-bars text-xl" />
    </button>
  </div>
  {/* Cart Header */}
  <section className="py-12 bg-gray-50">
    <div className="container mx-auto px-4">
      <h1 className="font-playfair text-3xl md:text-4xl">Your Cart</h1>
    </div>
  </section>
  {/* Cart Content */}
  <section className="py-8">
    <div className="container mx-auto px-4">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="lg:w-2/3">
          {/* Empty Cart State */}
          {/* <div class="empty-cart rounded-lg p-12 text-center">
                  <i class="fas fa-shopping-bag text-5xl text-pink-400 mb-4"></i>
                  <h3 class="font-playfair text-2xl mb-2">Your Cart is Empty</h3>
                  <p class="text-gray-600 mb-6">Looks like you haven't added anything to your cart yet</p>
                  <a href="#" class="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-full font-medium inline-block transition">
                      Start Shopping
                  </a>
              </div> */}
          {/* Cart with items */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
            {/* Cart Item 1 */}
            <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row">
              <div className="md:w-1/4 mb-4 md:mb-0">
                <img src="https://tse2.mm.bing.net/th/id/OIP.wY4IqrPi0VhCfIeOnLOeswHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Luminous Serum" className="w-full h-48 object-cover rounded-lg" />
              </div>
              <div className="md:w-3/4 md:pl-6 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-medium text-lg">Luminous Glow Serum</h3>
                    <p className="text-gray-500 text-sm">By La Prairie</p>
                  </div>
                  <span className="text-pink-500 font-medium text-lg">₹1000</span>
                </div>
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400 text-sm">
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star-half-alt" />
                  </div>
                  <span className="text-gray-500 text-sm ml-2">(1442 reviews)</span>
                </div>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                  <div className="quantity-selector">
                    <button className="quantity-btn decrement">-</button>
                    <input type="number" defaultValue={1} min={1} className="quantity-input" />
                    <button className="quantity-btn increment">+</button>
                  </div>
                  <div className="flex space-x-4">
                    <button className="text-gray-500 hover:text-pink-500 text-sm font-medium transition flex items-center">
                      <i className="far fa-heart mr-2" /> Move to Wishlist
                    </button>
                    <button className="text-gray-500 hover:text-pink-500 text-sm font-medium transition flex items-center">
                      <i className="far fa-trash-alt mr-2" /> Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
            {/* Cart Item 2 */}
            <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row">
              <div className="md:w-1/4 mb-4 md:mb-0">
                <img src="https://i.pinimg.com/1200x/e9/7e/e1/e97ee1c092ff5594b7cfdce6e4754de7.jpg" alt="Velvet Lipstick" className="w-full h-48 object-cover rounded-lg" />
              </div>
              <div className="md:w-3/4 md:pl-6 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-medium text-lg">Velvet Matte Lipstick</h3>
                    <p className="text-gray-500 text-sm">By Tom Ford</p>
                  </div>
                  <span className="text-pink-500 font-medium text-lg">₹4200</span>
                </div>
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400 text-sm">
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="far fa-star" />
                  </div>
                  <span className="text-gray-500 text-sm ml-2">(809 reviews)</span>
                </div>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                  <div className="quantity-selector">
                    <button className="quantity-btn decrement">-</button>
                    <input type="number" defaultValue={1} min={1} className="quantity-input" />
                    <button className="quantity-btn increment">+</button>
                  </div>
                  <div className="flex space-x-4">
                    <button className="text-gray-500 hover:text-pink-500 text-sm font-medium transition flex items-center">
                      <i className="far fa-heart mr-2" /> Move to Wishlist
                    </button>
                    <button className="text-gray-500 hover:text-pink-500 text-sm font-medium transition flex items-center">
                      <i className="far fa-trash-alt mr-2" /> Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
            {/* Promo Code */}
            <div className="p-4 border-b border-gray-100">
              <h3 className="font-medium mb-3">Promo Code</h3>
              <div className="flex">
                <input type="text" placeholder="Enter promo code" className="flex-1 px-4 py-3 rounded-l-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent" />
                <button className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-r-lg font-medium transition">
                  Apply
                </button>
              </div>
            </div>
            {/* Order Note */}
            <div className="p-4">
              <h3 className="font-medium mb-3">Order Note</h3>
              <textarea placeholder="Add a note to your order (optional)" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent h-24" defaultValue={""} />
            </div>
          </div>
          {/* Continue Shopping */}
          <div className="mt-6">
            <Link to="/" className="text-pink-500 hover:text-pink-600 font-medium flex items-center">
              <i className="fas fa-arrow-left mr-2" /> Continue Shopping
            </Link>
          </div>
        </div>
        {/* Order Summary */}
        <div className="lg:w-1/3">
          <div className="bg-gray-50 rounded-lg p-6 sticky top-4">
            <h3 className="font-playfair text-xl mb-6">Order Summary</h3>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal (2 items)</span>
                <span>₹</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="text-pink-500">Free</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span>₹00</span>
              </div>
              <div className="flex justify-between font-medium text-lg pt-3 border-t border-gray-200">
                <span>Total</span>
                <span>₹5200</span>
              </div>
            </div>
            <Link to="/payment" className="block w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-full font-medium transition mb-4 text-center">
                Proceed to Checkout
            </Link>
            <div className="text-center text-sm text-gray-500 mb-4">
              or
            </div>
            <Link to="/payment" className="block w-full bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 py-3 rounded-full font-medium transition text-center">
                Checkout with PayPal
            </Link>
            <div className="mt-6 text-sm text-gray-500">
              <p className="mb-2">By placing your order, you agree to PetalGlow's <a href="#" className="text-pink-500 hover:underline">Terms of Service</a> and <a href="#" className="text-pink-500 hover:underline">Privacy Policy</a>.</p>
              <div className="flex items-center justify-center">
                <i className="fas fa-lock text-pink-500 mr-2" />
                <span>Secure checkout</span>
              </div>
            </div>
          </div>
          {/* Recently Viewed */}
          <div className="bg-gray-50 rounded-lg p-6 mt-6">
            <h3 className="font-playfair text-xl mb-4">Recently Viewed</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="Product" className="w-16 h-16 object-cover rounded-lg" />
                <div className="ml-3">
                  <h4 className="font-medium text-sm">Hydrating Toner</h4>
                  <p className="text-gray-500 text-xs">By Tatcha</p>
                  <span className="text-pink-500 text-sm font-medium">₹65</span>
                </div>
              </div>
              <div className="flex items-center">
                <img src="https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="Product" className="w-16 h-16 object-cover rounded-lg" />
                <div className="ml-3">
                  <h4 className="font-medium text-sm">Mascara</h4>
                  <p className="text-gray-500 text-xs">By Charlotte Tilbury</p>
                  <span className="text-pink-500 text-sm font-medium">₹38</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Newsletter */}
  <section className="py-16 bg-pink-50">
    <div className="container mx-auto px-4 max-w-4xl">
      <div className="text-center">
        <h2 className="font-playfair text-3xl mb-4">Join Our Community</h2>
        <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
          Subscribe to our newsletter for exclusive offers, beauty tips, and early access to new products.
        </p>
        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input type="email" placeholder="Your email address" className="flex-1 px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent" />
          <button type="submit" className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full font-medium transition transform hover:scale-105">
            Subscribe
          </button>
        </form>
        <p className="text-gray-500 text-xs mt-4">
          By subscribing, you agree to our Privacy Policy and consent to receive updates from our company.
        </p>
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

export default Cart
