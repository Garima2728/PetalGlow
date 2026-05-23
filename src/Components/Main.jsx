import React from 'react'
import './Main.css'
import { Link } from 'react-router-dom'
import { addToCart } from '../api'

const Main = () => {
  const handleAddToBag = async (item) => {
    try {
      await addToCart(item)
      alert(`${item.name} added to your bag!`)
    } catch {
      alert('Could not add item. Is the backend running? (npm run server)')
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
          <Link to="/" className="font-playfair text-3xl font-bold tracking-wider">
            <span className="text-pink-500">PETAL</span><span className="text-gray-800">GLOW</span>
          </Link>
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
            <Link to="/login" className="hover:text-pink-500 transition">
              <i className="fas fa-user text-lg" />
            </Link>
            <Link to="/cart" className="hover:text-pink-500 transition relative">
                <i className="fas fa-shopping-bag text-lg" />
              <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
            </Link>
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
  {/* Hero Section */}
  <section className="hero-gradient relative overflow-hidden">
    <div className="container mx-auto px-4 py-24 md:py-32 flex flex-col md:flex-row items-center">
      <div className="md:w-1/2 z-10 mb-12 md:mb-0">
        <h1 className="font-playfair text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          <span className="text-pink-500">Illuminate</span> Your <br />
          <span className="text-gray-800">Natural Beauty</span>
        </h1>
        <p className="font-cormorant text-xl md:text-2xl text-gray-600 mb-8 max-w-lg">
          Discover our curated collection of premium beauty and wellness products, crafted to enhance your unique glow.
        </p>
        <div className="flex space-x-4">
          <a href="#" className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-full font-medium transition transform hover:scale-105 shadow-lg">
            Shop Now
          </a>
          <a href="#" className="border-2 border-gray-800 hover:bg-gray-800 hover:text-white text-gray-800 px-8 py-3 rounded-full font-medium transition transform hover:scale-105">
            Take Our Quiz
          </a>
        </div>
      </div>
      <div className="md:w-1/2 relative">
        <div className="floating relative z-10">
          <img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1287&q=80" alt="Luxury Beauty Products" className="rounded-lg shadow-2xl w-full max-w-md mx-auto" />
        </div>
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-pink-200 rounded-full opacity-50" />
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-purple-200 rounded-full opacity-40" />
      </div>
    </div>
  </section>
  {/* Brand Showcase */}
  <section className="py-12 bg-gray-50 diamond-pattern">
    <div className="container mx-auto px-4">
      <h2 className="font-playfair text-3xl text-center mb-12">Featured Brands</h2>
      <div className="flex flex-wrap justify-center gap-8 md:gap-12">
        <div className="brand-logo hover:scale-110 transition duration-300">
          <img src="https://th.bing.com/th/id/R.f5c363dbee2cca5ec8ea16d9fdf7c50d?rik=AAd05BVVLFIllA&riu=http%3a%2f%2fallvectorlogo.com%2fimg%2f2017%2f09%2fla-mer-logo.png&ehk=XahC0VJ2t%2b%2bXSnPnPoOvqvv%2fSc3PkMkn764bLkE6z1U%3d&risl=&pid=ImgRaw&r=0" alt="La Mer" className="h-20 opacity-70 hover:opacity-100" />
        </div>
        <div className="brand-logo hover:scale-110 transition duration-300">
          <img src="https://tse3.mm.bing.net/th/id/OIP.ed9tszh10Dk8FiC2ThB3DQHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Chanel" className="h-20 opacity-70 hover:opacity-100" />
        </div>
        <div className="brand-logo hover:scale-110 transition duration-300">
          <img src="https://tse4.mm.bing.net/th/id/OIP.2zZ_htlJLgKDVc3Wl1vGTgHaEP?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Drunk Elephant" className="h-20 opacity-70 hover:opacity-100" />
        </div>
        <div className="brand-logo hover:scale-110 transition duration-300">
          <img src="https://th.bing.com/th/id/OIP.0bKOhuSxMrVLklI0xqb90wHaEK?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Tom Ford" className="h-20 opacity-70 hover:opacity-100" />
        </div>
        <div className="brand-logo hover:scale-110 transition duration-300">
          <img src="https://www.kron4.com/wp-content/uploads/sites/11/2021/07/AB-Logo-Black-1.png" alt="Augustinus Bader" className="h-20 opacity-70 hover:opacity-100" />
        </div>
      </div>
    </div>
  </section>
  {/* Featured Categories */}
  <section className="py-16">
    <div className="container mx-auto px-4">
      <h2 className="font-playfair text-3xl text-center mb-12">Shop By Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <a href="#" className="category-card group relative overflow-hidden rounded-lg h-64">
          <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="Skincare" className="w-full h-full object-cover transition duration-500 group-hover:scale-110" />
          <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
            <h3 className="font-playfair text-2xl text-white">Skincare</h3>
          </div>
        </a>
        <a href="#" className="category-card group relative overflow-hidden rounded-lg h-64">
          <img src="https://tse1.explicit.bing.net/th/id/OIP.TXMwfujM-ZtMutrH9ArqAgAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Makeup" className="w-full h-full object-cover transition duration-500 group-hover:scale-110" />
          <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
            <h3 className="font-playfair text-2xl text-white">Makeup</h3>
          </div>
        </a>
        <a href="#" className="category-card group relative overflow-hidden rounded-lg h-64">
          <img src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80" alt="Fragrance" className="w-full h-full object-cover transition duration-500 group-hover:scale-110" />
          <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
            <h3 className="font-playfair text-2xl text-white">Fragrance</h3>
          </div>
        </a>
        <a href="#" className="category-card group relative overflow-hidden rounded-lg h-64">
          <img src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="Wellness" className="w-full h-full object-cover transition duration-500 group-hover:scale-110" />
          <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
            <h3 className="font-playfair text-2xl text-white">Wellness</h3>
          </div>
        </a>
      </div>
    </div>
  </section>
  {/* New Arrivals */}
  <section className="py-16 bg-gray-50">
    <div className="container mx-auto px-4">
      <div className="flex justify-between items-center mb-8">
        <h2 className="font-playfair text-3xl">New Arrivals</h2>
        <a href="#" className="text-pink-500 hover:text-pink-600 font-medium flex items-center">
          View All <i className="fas fa-arrow-right ml-2" />
        </a>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {/* Product 1 */}
        <div className="product-card bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition duration-300 group">
          <div className="relative overflow-hidden">
            <img src="https://tse2.mm.bing.net/th/id/OIP.wY4IqrPi0VhCfIeOnLOeswHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Luminous Serum" className="w-full h-64 object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute top-4 right-4 flex flex-col space-y-2">
              <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-700 hover:bg-pink-500 hover:text-white transition">
                <i className="far fa-heart" />
              </button>
              <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-700 hover:bg-pink-500 hover:text-white transition">
                <i className="fas fa-eye" />
              </button>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
              <span className="text-white text-sm font-medium">Best Seller</span>
            </div>
          </div>
          <div className="p-4">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-medium text-gray-800">Luminous Glow Serum</h3>
              <span className="text-pink-500 font-medium">₹1000</span>
            </div>
            <p className="text-gray-500 text-sm mb-3">By La Prairie</p>
            <div className="flex items-center mb-2">
              <div className="flex text-yellow-400">
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star-half-alt" />
              </div>
              <span className="text-gray-500 text-sm ml-2">(1442)</span>
            </div>
            <button type="button" onClick={() => handleAddToBag({ id: 1, name: 'Luminous Glow Serum', price: 1000 })} className="w-full bg-gray-100 hover:bg-pink-500 hover:text-white text-gray-800 py-2 rounded-full transition flex items-center justify-center">
              <i className="fas fa-shopping-bag mr-2" /> Add to Bag
            </button>
          </div>
        </div>
        {/* Product 2 */}
        <div className="product-card bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition duration-300 group">
          <div className="relative overflow-hidden">
            <img src="https://i.pinimg.com/1200x/e9/7e/e1/e97ee1c092ff5594b7cfdce6e4754de7.jpg" alt="Velvet Lipstick" className="w-full h-64 object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute top-4 right-4 flex flex-col space-y-2">
              <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-700 hover:bg-pink-500 hover:text-white transition">
                <i className="far fa-heart" />
              </button>
              <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-700 hover:bg-pink-500 hover:text-white transition">
                <i className="fas fa-eye" />
              </button>
            </div>
          </div>
          <div className="p-4">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-medium text-gray-800">Velvet Matte Lipstick</h3>
              <span className="text-pink-500 font-medium">₹4200</span>
            </div>
            <p className="text-gray-500 text-sm mb-3">By Tom Ford</p>
            <div className="flex items-center mb-2">
              <div className="flex text-yellow-400">
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="far fa-star" />
              </div>
              <span className="text-gray-500 text-sm ml-2">(809)</span>
            </div>
            <button type="button" onClick={() => handleAddToBag({ id: 2, name: 'Velvet Matte Lipstick', price: 4200 })} className="w-full bg-gray-100 hover:bg-pink-500 hover:text-white text-gray-800 py-2 rounded-full transition flex items-center justify-center">
              <i className="fas fa-shopping-bag mr-2" /> Add to Bag
            </button>
          </div>
        </div>
        {/* Product 3 */}
        <div className="product-card bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition duration-300 group">
          <div className="relative overflow-hidden">
            <img src="https://i.pinimg.com/736x/26/a5/99/26a599d8fcd4a32fb6eed46bbc1a00cb.jpg" alt="Night Cream" className="w-full h-64 object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute top-4 right-4 flex flex-col space-y-2">
              <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-700 hover:bg-pink-500 hover:text-white transition">
                <i className="far fa-heart" />
              </button>
              <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-700 hover:bg-pink-500 hover:text-white transition">
                <i className="fas fa-eye" />
              </button>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
              <span className="text-white text-sm font-medium">Limited Edition</span>
            </div>
          </div>
          <div className="p-4">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-medium text-gray-800">Overnight Renewal Cream</h3>
              <span className="text-pink-500 font-medium">₹1210</span>
            </div>
            <p className="text-gray-500 text-sm mb-3">By Augustinus Bader</p>
            <div className="flex items-center mb-2">
              <div className="flex text-yellow-400">
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star" />
              </div>
              <span className="text-gray-500 text-sm ml-2">(2546)</span>
            </div>
            <button type="button" onClick={() => handleAddToBag({ id: 3, name: 'Overnight Renewal Cream', price: 1210 })} className="w-full bg-gray-100 hover:bg-pink-500 hover:text-white text-gray-800 py-2 rounded-full transition flex items-center justify-center">
              <i className="fas fa-shopping-bag mr-2" /> Add to Bag
            </button>
          </div>
        </div>
        {/* Product 4 */}
        <div className="product-card bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition duration-300 group">
          <div className="relative overflow-hidden">
            <img src="https://cdn.shopify.com/s/files/1/0259/7733/products/tom-ford-noir-de-noir-100ml_1024x1024.png?v=1554870982" alt="Perfume" className="w-full h-64 object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute top-4 right-4 flex flex-col space-y-2">
              <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-700 hover:bg-pink-500 hover:text-white transition">
                <i className="far fa-heart" />
              </button>
              <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-700 hover:bg-pink-500 hover:text-white transition">
                <i className="fas fa-eye" />
              </button>
            </div>
          </div>
          <div className="p-4">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-medium text-gray-800">Noir de Noir</h3>
              <span className="text-pink-500 font-medium">₹2850</span>
            </div>
            <p className="text-gray-500 text-sm mb-3">By Tom Ford</p>
            <div className="flex items-center mb-2">
              <div className="flex text-yellow-400">
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star" />
                <i className="fas fa-star-half-alt" />
              </div>
              <span className="text-gray-500 text-sm ml-2">(730)</span>
            </div>
            <button type="button" onClick={() => handleAddToBag({ id: 4, name: 'Noir de Noir', price: 2850 })} className="w-full bg-gray-100 hover:bg-pink-500 hover:text-white text-gray-800 py-2 rounded-full transition flex items-center justify-center">
              <i className="fas fa-shopping-bag mr-2" /> Add to Bag
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Beauty Quiz */}
  <section className="py-16 skin-quiz-gradient">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center rounded-xl overflow-hidden shadow-lg">
        <div className="md:w-1/2 p-8 md:p-12">
          <h2 className="font-playfair text-3xl md:text-4xl mb-6">Find Your Perfect Routine</h2>
          <p className="text-gray-700 mb-8 text-lg">
            Our personalized beauty quiz helps you discover products tailored to your unique skin type, concerns, and preferences.
          </p>
          <button className="bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-full font-medium transition transform hover:scale-105">
            Take the Quiz
          </button>
        </div>
        <div className="md:w-1/2">
          <img src="https://static.vecteezy.com/system/resources/thumbnails/037/204/997/small_2x/ai-generated-beautiful-face-of-young-woman-with-perfect-health-skin-spa-concept-pink-background-free-photo.jpg" alt="Beauty Quiz" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  </section>
  {/* Luxury Experience */}
  <section className="py-16 relative overflow-hidden">
    <div className="absolute inset-0 bg-black opacity-60 z-0" />
    <div className="parallax bg-fixed" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80")'}} />
    <div className="container mx-auto px-4 relative z-10">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="font-playfair text-4xl text-white mb-6 glow-text">The PetalGlow Experience</h2>
        <p className="text-gray-200 mb-8 text-lg">
          We go beyond beauty products to offer a complete luxury experience. From personalized consultations to exclusive events, discover what makes PetalGlow different.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 border border-white border-opacity-20">
            <div className="text-pink-300 text-3xl mb-3">
              <i className="fas fa-gem" />
            </div>
            <h3 className="font-medium text-white mb-2">Luxury Samples</h3>
            <p className="text-gray-200 text-sm">With every order</p>
          </div>
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 border border-white border-opacity-20">
            <div className="text-pink-300 text-3xl mb-3">
              <i className="fas fa-truck" />
            </div>
            <h3 className="font-medium text-white mb-2">Free Shipping</h3>
            <p className="text-gray-200 text-sm">On orders over ₹500</p>
          </div>
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 border border-white border-opacity-20">
            <div className="text-pink-300 text-3xl mb-3">
              <i className="fas fa-gift" />
            </div>
            <h3 className="font-medium text-white mb-2">Gift Wrapping</h3>
            <p className="text-gray-200 text-sm">Complimentary service</p>
          </div>
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 border border-white border-opacity-20">
            <div className="text-pink-300 text-3xl mb-3">
              <i className="fas fa-star" />
            </div>
            <h3 className="font-medium text-white mb-2">VIP Rewards</h3>
            <p className="text-gray-200 text-sm">Exclusive benefits</p>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Testimonials */}
  <section className="py-16 bg-white">
    <div className="container mx-auto px-4">
      <h2 className="font-playfair text-3xl text-center mb-12">What Our Clients Say</h2>
      <div className="relative">
        <div className="scroll-snap flex overflow-x-auto pb-8 -mx-4 px-4 snap-mandatory snap-x">
          {/* Testimonial 1 */}
          <div className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 px-4">
            <div className="bg-gray-50 p-8 rounded-lg h-full">
              <div className="flex items-center mb-6">
                <img src="https://randomuser.me/api/portraits/women/43.jpg" alt="Sarah J." className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <h4 className="font-medium">Sarah J.</h4>
                  <div className="flex text-yellow-400 text-sm">
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic mb-6">
                "The Luminous Glow Serum has transformed my skin. I've never received so many compliments! The PetalGlow team helped me find the perfect routine for my sensitive skin."
              </p>
              <div className="text-sm text-gray-500">
                <span>Verified Purchase</span>
                <span className="mx-2">•</span>
                <span>May 12, 2023</span>
              </div>
            </div>
          </div>
          {/* Testimonial 2 */}
          <div className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 px-4">
            <div className="bg-gray-50 p-8 rounded-lg h-full">
              <div className="flex items-center mb-6">
                <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="Emily R." className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <h4 className="font-medium">Emily R.</h4>
                  <div className="flex text-yellow-400 text-sm">
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star-half-alt" />
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic mb-6">
                "I love the personalized recommendations from the beauty quiz. The products I received were perfect for my combination skin. The packaging is luxurious and makes me feel special every time I use them."
              </p>
              <div className="text-sm text-gray-500">
                <span>Verified Purchase</span>
                <span className="mx-2">•</span>
                <span>June 3, 2023</span>
              </div>
            </div>
          </div>
          {/* Testimonial 3 */}
          <div className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 px-4">
            <div className="bg-gray-50 p-8 rounded-lg h-full">
              <div className="flex items-center mb-6">
                <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Michael T." className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <h4 className="font-medium">Michael T.</h4>
                  <div className="flex text-yellow-400 text-sm">
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic mb-6">
                "As someone who's new to skincare, I appreciated the detailed consultation. The cologne I purchased smells incredible and lasts all day. Will definitely be shopping here again."
              </p>
              <div className="text-sm text-gray-500">
                <span>Verified Purchase</span>
                <span className="mx-2">•</span>
                <span>April 28, 2023</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Instagram Feed */}
  <section className="py-16 bg-gray-50">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <h2 className="font-playfair text-3xl">#PetalGlow</h2>
        <a href="#" className="text-pink-500 hover:text-pink-600 font-medium flex items-center">
          Follow Us <i className="fab fa-instagram ml-2 text-xl" />
        </a>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <a href="#" className="group relative overflow-hidden rounded-lg">
          <img src="https://i.pinimg.com/1200x/64/fa/5a/64fa5af40c45a4b56e1a935cd7fd2cce.jpg" alt="Instagram Post" className="w-full h-64 object-cover transition duration-500 group-hover:scale-110" />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 flex items-center justify-center transition">
            <i className="fab fa-instagram text-white text-3xl opacity-0 group-hover:opacity-100 transition" />
          </div>
        </a>
        <a href="#" className="group relative overflow-hidden rounded-lg">
          <img src="https://i.pinimg.com/736x/3f/27/77/3f277777246404103ed65022fb509a26.jpg" alt="Instagram Post" className="w-full h-64 object-cover transition duration-500 group-hover:scale-110" />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 flex items-center justify-center transition">
            <i className="fab fa-instagram text-white text-3xl opacity-0 group-hover:opacity-100 transition" />
          </div>
        </a>
        <a href="#" className="group relative overflow-hidden rounded-lg">
          <img src="https://i.pinimg.com/736x/f1/50/5f/f1505fc847760320b0fa1e998a2eccd0.jpg" alt="Instagram Post" className="w-full h-64 object-cover transition duration-500 group-hover:scale-110" />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 flex items-center justify-center transition">
            <i className="fab fa-instagram text-white text-3xl opacity-0 group-hover:opacity-100 transition" />
          </div>
        </a>
        <a href="#" className="group relative overflow-hidden rounded-lg">
          <img src="https://i.pinimg.com/736x/e5/e0/cf/e5e0cf6c81cf036e7452b4907de1373b.jpg" alt="Instagram Post" className="w-full h-64 object-cover transition duration-500 group-hover:scale-110" />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 flex items-center justify-center transition">
            <i className="fab fa-instagram text-white text-3xl opacity-0 group-hover:opacity-100 transition" />
          </div>
        </a>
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
  {/* Quick View Modal (Hidden by default) */}
  <div className="fixed inset-0 z-50 hidden overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
    <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
      <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" />
      <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">​</span>
      <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
        <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
          <div className="sm:flex sm:items-start">
            <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
              <h3 className="text-lg leading-6 font-medium text-gray-900" id="modal-title">
                Quick View
              </h3>
              <div className="mt-2">
                <p className="text-sm text-gray-500">
                  Product details would appear here for quick viewing without leaving the page.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
          <button type="button" className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
            Close
          </button>
          <button type="button" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-pink-600 text-base font-medium text-white hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 sm:ml-3 sm:w-auto sm:text-sm">
            Add to Bag
          </button>
        </div>
      </div>
    </div>
  </div>
  {/* Mini Cart (Hidden by default) */}
  <div className="fixed right-0 top-0 h-full w-full md:w-96 bg-white shadow-xl z-50 transform translate-x-full transition-transform duration-300 ease-in-out">
    <div className="p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-playfair text-xl">Your Bag (3)</h3>
        <button className="text-gray-500 hover:text-gray-700">
          <i className="fas fa-times" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto space-y-4">
        {/* Cart Item 1 */}
        <div className="flex border-b pb-4">
          <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden">
            <img src="https://images.unsplash.com/photo-1610540604749-8f1c6a7d5b1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="Product" className="w-full h-full object-cover" />
          </div>
          <div className="ml-4 flex-1">
            <div className="flex justify-between">
              <h4 className="font-medium">Luminous Glow Serum</h4>
              <span className="font-medium">₹85</span>
            </div>
            <p className="text-gray-500 text-sm">By La Prairie</p>
            <div className="flex items-center mt-2">
              <button className="text-gray-500 hover:text-pink-500">
                <i className="fas fa-minus" />
              </button>
              <span className="mx-2">1</span>
              <button className="text-gray-500 hover:text-pink-500">
                <i className="fas fa-plus" />
              </button>
              <button className="ml-4 text-gray-500 hover:text-pink-500 text-sm">
                <i className="far fa-trash-alt" /> Remove
              </button>
            </div>
          </div>
        </div>
        {/* Cart Item 2 */}
        <div className="flex border-b pb-4">
          <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden">
            <img src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="Product" className="w-full h-full object-cover" />
          </div>
          <div className="ml-4 flex-1">
            <div className="flex justify-between">
              <h4 className="font-medium">Velvet Matte Lipstick</h4>
              <span className="font-medium">₹42</span>
            </div>
            <p className="text-gray-500 text-sm">By Tom Ford</p>
            <div className="flex items-center mt-2">
              <button className="text-gray-500 hover:text-pink-500">
                <i className="fas fa-minus" />
              </button>
              <span className="mx-2">1</span>
              <button className="text-gray-500 hover:text-pink-500">
                <i className="fas fa-plus" />
              </button>
              <button className="ml-4 text-gray-500 hover:text-pink-500 text-sm">
                <i className="far fa-trash-alt" /> Remove
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t pt-4">
        <div className="flex justify-between mb-2">
          <span>Subtotal</span>
          <span>₹127</span>
        </div>
        <div className="flex justify-between mb-4">
          <span>Shipping</span>
          <span className="text-pink-500">Free</span>
        </div>
        <div className="flex justify-between font-medium text-lg mb-6">
          <span>Total</span>
          <span>₹127</span>
        </div>
        <button className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-full font-medium transition">
          Proceed to Checkout
        </button>
        <a href="#" className="block text-center mt-4 text-pink-500 hover:text-pink-600 font-medium">
          Continue Shopping
        </a>
      </div>
    </div>
  </div>
</div>

    </>
  )
}

export default Main
