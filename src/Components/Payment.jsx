import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Payment.css'
import { placeOrder } from '../api'

const Payment = () => {
  const navigate = useNavigate()

  const handleCompleteOrder = async () => {
    try {
      const result = await placeOrder({ paymentMethod: 'card' })
      alert(`Order #${result.order.id} placed successfully!`)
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
  {/* Mobile Menu Button */}
  <div className="lg:hidden fixed bottom-6 right-6 z-50">
    <button className="bg-pink-500 text-white rounded-full p-4 shadow-lg hover:bg-pink-600 transition transform hover:scale-110">
      <i className="fas fa-bars text-xl" />
    </button>
  </div>
  {/* Checkout Progress */}
  <section className="py-6 border-b border-gray-100">
    <div className="container mx-auto px-4">
      <div className="flex justify-center">
        <div className="flex items-center w-full max-w-2xl">
          <div className="flex flex-col items-center relative">
            <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white font-medium">1</div>
            <span className="text-sm mt-2 font-medium text-pink-500">Cart</span>
          </div>
          <div className="flex-1 h-1 bg-gray-200 mx-2">
            <div className="h-1 bg-pink-500" style={{width: '100%'}} />
          </div>
          <div className="flex flex-col items-center relative">
            <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white font-medium">2</div>
            <span className="text-sm mt-2 font-medium text-pink-500">Information</span>
          </div>
          <div className="flex-1 h-1 bg-gray-200 mx-2">
            <div className="h-1 bg-pink-500" style={{width: '100%'}} />
          </div>
          <div className="flex flex-col items-center relative">
            <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white font-medium">3</div>
            <span className="text-sm mt-2 font-medium text-pink-500">Shipping</span>
          </div>
          <div className="flex-1 h-1 bg-gray-200 mx-2">
            <div className="h-1 bg-gray-200" style={{width: '0%'}} />
          </div>
          <div className="flex flex-col items-center relative">
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-medium">4</div>
            <span className="text-sm mt-2 font-medium text-gray-500">Payment</span>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Checkout Content */}
  <section className="py-12">
    <div className="container mx-auto px-4">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Column - Payment Form */}
        <div className="lg:w-2/3">
          <h2 className="font-playfair text-2xl mb-6">Payment Method</h2>
          {/* Payment Methods */}
          <div className="space-y-4 mb-8">
            <div className="payment-card rounded-lg p-4 cursor-pointer selected">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-pink-500 mr-4">
                  <i className="far fa-credit-card" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">Credit/Debit Card</h3>
                  <p className="text-gray-500 text-sm">Pay with Visa, Mastercard, American Express, or Discover</p>
                </div>
                <div className="flex space-x-2">
                </div>
              </div>
              {/* Credit Card Form (shown when selected) */}
              <div className="mt-6 pl-14">
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="card-number">Card Number</label>
                  <input type="text" id="card-number" placeholder="1234 5678 9012 3456" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent" />
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="expiry">Expiry Date</label>
                    <input type="text" id="expiry" placeholder="MM/YY" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="cvv">CVV</label>
                    <input type="text" id="cvv" placeholder="123" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent" />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="card-name">Name on Card</label>
                  <input type="text" id="card-name" placeholder="John Doe" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent" />
                </div>
              </div>
            </div>
            <div className="payment-card rounded-lg p-4 cursor-pointer">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 mr-4">
                  <i className="fab fa-paypal" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">PayPal</h3>
                  <p className="text-gray-500 text-sm">Pay securely with your PayPal account</p>
                </div>
              </div>
            </div>
            <div className="payment-card rounded-lg p-4 cursor-pointer">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 mr-4">
                  <i className="fas fa-mobile-alt" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">UPI Payment</h3>
                  <p className="text-gray-500 text-sm">Pay instantly with UPI apps like Google Pay, PhonePe</p>
                </div>
                <div className="flex space-x-2">
                  <img src="https://cdn-icons-png.flaticon.com/512/825/825454.png" alt="Google Pay" className="h-6" />
                  <img src="https://cdn-icons-png.flaticon.com/512/825/825465.png" alt="PhonePe" className="h-6" />
                </div>
              </div>
            </div>
            <div className="payment-card rounded-lg p-4 cursor-pointer">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 mr-4">
                  <i className="fas fa-wallet" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">Wallet</h3>
                  <p className="text-gray-500 text-sm">Pay using your PetalGlow Wallet balance</p>
                </div>
                <span className="text-pink-500 font-medium">₹0 available</span>
              </div>
            </div>
          </div>
          {/* Shipping Address */}
          <div className="mb-8">
            <h3 className="font-playfair text-xl mb-4">Shipping Address</h3>
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-medium">Sarah Johnson</h4>
                  <p className="text-gray-600">123 Beauty Lane, Apt 4B</p>
                  <p className="text-gray-600">Mumbai, Maharashtra 400001</p>
                  <p className="text-gray-600">India</p>
                  <p className="text-gray-600">+91 98765 43210</p>
                </div>
                <button className="text-pink-500 hover:text-pink-600 text-sm font-medium">
                  Change
                </button>
              </div>
              <div className="flex items-center">
                <input type="checkbox" id="save-address" className="rounded text-pink-500 focus:ring-pink-500 mr-2" />
                <label htmlFor="save-address" className="text-gray-700 text-sm">Save this address for future purchases</label>
              </div>
            </div>
          </div>
          {/* Shipping Method */}
          <div className="mb-8">
            <h3 className="font-playfair text-xl mb-4">Shipping Method</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <input type="radio" id="standard-shipping" name="shipping" defaultChecked className="h-4 w-4 text-pink-500 focus:ring-pink-500 mr-3" />
                  <div>
                    <label htmlFor="standard-shipping" className="font-medium">Standard Shipping</label>
                    <p className="text-gray-500 text-sm">Delivery in 5-7 business days</p>
                  </div>
                </div>
                <span className="font-medium">Free</span>
              </div>
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <input type="radio" id="express-shipping" name="shipping" className="h-4 w-4 text-pink-500 focus:ring-pink-500 mr-3" />
                  <div>
                    <label htmlFor="express-shipping" className="font-medium">Express Shipping</label>
                    <p className="text-gray-500 text-sm">Delivery in 2-3 business days</p>
                  </div>
                </div>
                <span className="font-medium">₹150</span>
              </div>
            </div>
          </div>
          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6 border-t border-gray-200">
            <a href="#" className="text-pink-500 hover:text-pink-600 font-medium flex items-center">
              <i className="fas fa-arrow-left mr-2" /> Return to shipping
            </a>
            <button type="button" onClick={handleCompleteOrder} className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-full font-medium transition">
              Complete Order
            </button>
          </div>
        </div>
        {/* Right Column - Order Summary */}
        <div className="lg:w-1/3">
          <div className="bg-gray-50 rounded-lg p-6 sticky top-4">
            <h3 className="font-playfair text-xl mb-6">Order Summary</h3>
            {/* Order Items */}
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <div className="flex">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden mr-4">
                    <img src="https://tse2.mm.bing.net/th/id/OIP.wY4IqrPi0VhCfIeOnLOeswHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Product" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-medium">Luminous Glow Serum</h4>
                    <p className="text-gray-500 text-sm">By La Prairie</p>
                    <p className="text-gray-500 text-sm">Qty: 1</p>
                  </div>
                </div>
                <span className="font-medium">₹1000</span>
              </div>
              <div className="flex justify-between">
                <div className="flex">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden mr-4">
                    <img src="https://i.pinimg.com/1200x/e9/7e/e1/e97ee1c092ff5594b7cfdce6e4754de7.jpg" alt="Product" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-medium">Velvet Matte Lipstick</h4>
                    <p className="text-gray-500 text-sm">By Tom Ford</p>
                    <p className="text-gray-500 text-sm">Qty: 1</p>
                  </div>
                </div>
                <span className="font-medium">₹4200</span>
              </div>
            </div>
            {/* Order Summary */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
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
                <span />
              </div>
            </div>
            {/* Promo Code */}
            <div className="mb-6">
              <label htmlFor="promo-code" className="block text-gray-700 text-sm font-medium mb-2">Promo Code</label>
              <div className="flex">
                <input type="text" id="promo-code" placeholder="Enter code" className="flex-1 px-4 py-3 rounded-l-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent" />
                <button className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-3 rounded-r-lg font-medium transition">
                  Apply
                </button>
              </div>
            </div>
            {/* Secure Checkout */}
            <div className="flex items-center text-sm text-gray-500">
              <i className="fas fa-lock text-pink-500 mr-2" />
              <span>Secure checkout</span>
            </div>
          </div>
          {/* Need Help */}
          <div className="bg-gray-50 rounded-lg p-6 mt-6">
            <h3 className="font-playfair text-xl mb-4">Need Help?</h3>
            <p className="text-gray-600 mb-4">Our customer service team is available 24/7 to assist you with any questions.</p>
            <div className="flex items-center text-pink-500">
              <i className="fas fa-phone-alt mr-2" />
              <span>+1 (800) 123-4567</span>
            </div>
            <div className="flex items-center text-pink-500 mt-2">
              <i className="fas fa-envelope mr-2" />
              <span>help@petalsglow.com</span>
            </div>
          </div>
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

export default Payment
