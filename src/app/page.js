'use client'

import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { ShoppingCart, Coffee, Search, MapPin, Clock, Star } from 'lucide-react'
import { setMenuItems } from '../store/slices/menu-slice'
import { addToCart, removeFromCart } from '../store/slices/cart-slice'
import Button from '../components/ui/Button'
import SearchInput from '../components/ui/SearchInput'
import Card from '../components/ui/Card'
import ContinentalDishesSection from '../components/continental-dishes-section'
import BookingModal from '../components/modals/booking-modal'
import CartModal from '../components/modals/cart-modal'
import menuData from '../../data/menu.json'
import Image from 'next/image'

export default function Home() {
  const dispatch = useDispatch()
  const { items: menuItems } = useSelector(state => state.menu)
  const { items: cartItems, totalAmount, totalQuantity } = useSelector(state => state.cart)
  
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
  const [isCartModalOpen, setIsCartModalOpen] = useState(false)
  
  // Load menu data on component mount
  useEffect(() => {
    dispatch(setMenuItems(menuData))
  }, [dispatch])
  
  // Get unique categories
  const categories = ['All', ...new Set(menuData.map(item => item.category))]
  
  // Filter menu items based on search term and category
  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })
  
  const getCartQuantity = (itemId) => {
    const cartItem = cartItems.find(item => item.id === itemId)
    return cartItem ? cartItem.quantity : 0
  }
  
  const handleAddToCart = (item) => {
    dispatch(addToCart(item))
  }
  
  const handleRemoveFromCart = (item) => {
    dispatch(removeFromCart(item))
  }
  
  return (
    <div className="min-h-screen bg-cream-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Coffee className="h-8 w-8 text-coffee-600 mr-2" />
              <div>
                <h1 className="text-2xl font-bold text-coffee-900">Brew & Bean</h1>
                <p className="text-xs text-coffee-500">Artisan Coffee Shop</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              {/* Store Info */}
              <div className="hidden md:flex items-center space-x-4 text-sm text-coffee-600">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>123 Coffee St</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>6AM - 8PM</span>
                </div>
                <div className="flex items-center">
                  <Star className="h-4 w-4 mr-1 fill-current text-yellow-400" />
                  <span>4.8</span>
                </div>
              </div>
              
              {/* Cart */}
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setIsCartModalOpen(true)}
                  className="relative p-2 hover:bg-cream-100 rounded-full transition-colors"
                >
                  <ShoppingCart className="h-6 w-6 text-coffee-600" />
                  {totalQuantity > 0 && (
                    <span className="absolute -top-1 -right-1 bg-coffee-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {totalQuantity}
                    </span>
                  )}
                </button>
                <span className="text-lg font-semibold text-coffee-900">
                  ${totalAmount.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-coffee-800/80 to-coffee-600/80 text-white h-screen overflow-hidden flex items-center justify-center">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
          }}
        />
        
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Subtle coffee beans overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-8 h-8 bg-white rounded-full float-animation"></div>
          <div className="absolute top-32 left-32 w-6 h-6 bg-cream-200 rounded-full coffee-bean-animation" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-20 right-20 w-10 h-10 bg-white rounded-full float-animation" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-20 left-20 w-7 h-7 bg-cream-200 rounded-full coffee-bean-animation" style={{animationDelay: '3s'}}></div>
          <div className="absolute bottom-32 right-32 w-5 h-5 bg-white rounded-full float-animation" style={{animationDelay: '4s'}}></div>
          <div className="absolute top-1/2 left-1/4 w-6 h-6 bg-cream-200 rounded-full coffee-bean-animation" style={{animationDelay: '5s'}}></div>
          <div className="absolute top-1/3 right-1/3 w-8 h-8 bg-white rounded-full float-animation" style={{animationDelay: '6s'}}></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <Coffee className="h-20 w-20 mx-auto text-cream-200 mb-6" />
          </div>
          <h2 className="text-6xl md:text-7xl font-bold mb-8 text-shadow-lg">Welcome to Brew & Bean</h2>
          <p className="text-2xl md:text-3xl text-cream-100 mb-12 max-w-3xl mx-auto leading-relaxed">
            Experience the perfect blend of artisan coffee, fresh pastries, and cozy atmosphere. 
            Where every cup tells a story.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              variant="secondary" 
              size="large" 
              className="shadow-lg hover:shadow-xl transition-shadow text-lg px-8 py-4"
              onClick={() => setIsBookingModalOpen(true)}
            >
              Book a Table
            </Button>
            <Button 
              variant="outline" 
              size="large" 
              className="border-cream-300 text-cream-100 hover:bg-cream-100 hover:text-coffee-800 shadow-lg hover:shadow-xl transition-shadow text-lg px-8 py-4"
              onClick={() => setIsCartModalOpen(true)}
            >
              Order Online
            </Button>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="bg-cream-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image Side */}
            <div className="order-2 md:order-1">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                  alt="Coffee shop interior" 
                  className="rounded-lg shadow-xl w-full h-96 object-cover"
                />
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-coffee-200 rounded-full opacity-60"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-cream-300 rounded-full opacity-70"></div>
              </div>
            </div>
            
            {/* Content Side */}
            <div className="order-1 md:order-2">
              <div className="max-w-lg">
                <h2 className="text-4xl md:text-5xl font-bold text-coffee-900 mb-6 leading-tight">
                  Our Story
                </h2>
                <p className="text-lg text-coffee-700 mb-6 leading-relaxed">
                  At Brew & Bean, we believe in the art of coffee. Founded with a passion for exceptional brews and a cozy atmosphere, our journey began with a simple idea: to create a space where community gathers over the perfect cup.
                </p>
                <p className="text-lg text-coffee-700 mb-8 leading-relaxed">
                  We meticulously source the finest beans from around the world, ensuring every sip delivers a rich, unforgettable experience. From classic espressos to innovative seasonal lattes, each drink is crafted with care and precision.
                </p>
                <Button 
                  variant="coffee" 
                  size="large" 
                  className="shadow-lg hover:shadow-xl transition-shadow"
                  onClick={() => setIsBookingModalOpen(true)}
                >
                  Book a Table
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

        {/* Coffee Menu Section */}
        <section className="bg-cream-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
              
              {/* Left Column - Coffee Types */}
              <div className="flex-1 space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-coffee-200 rounded-full flex items-center justify-center">
                      <Coffee className="h-6 w-6 text-coffee-700" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-coffee-900 mb-2">ESPRESSO</h3>
                    <p className="text-coffee-600 leading-relaxed">
                      Rich, full-bodied espresso shot with a perfect crema. Our signature blend delivers intense flavor and aromatic complexity.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-coffee-200 rounded-full flex items-center justify-center">
                      <Coffee className="h-6 w-6 text-coffee-700" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-coffee-900 mb-2">CAPPUCCINO</h3>
                    <p className="text-coffee-600 leading-relaxed">
                      Classic Italian coffee with steamed milk and foam. Perfect balance of espresso, milk, and airy foam.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-coffee-200 rounded-full flex items-center justify-center">
                      <Coffee className="h-6 w-6 text-coffee-700" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-coffee-900 mb-2">AMERICANO</h3>
                    <p className="text-coffee-600 leading-relaxed">
                      Espresso diluted with hot water for a lighter taste. Smooth and refreshing, perfect for any time of day.
                    </p>
                  </div>
                </div>
              </div>

              {/* Center - Coffee Cup Image */}
              <div className="flex-shrink-0">
                <div className="relative">
                  <Image
                    src="https://graphicfort.com/templates/plume/images/index/cafe/003.png" 
                    alt="Coffee cup" 
                    className="w-64 h-80 object-contain"
                    width={256}
                    height={320}
                  />
                  {/* Decorative elements around the cup */}
                  <div className="absolute -top-4 -right-4 w-8 h-8 bg-coffee-300 rounded-full opacity-60"></div>
                  <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-cream-400 rounded-full opacity-70"></div>
                  <div className="absolute top-1/2 -left-8 w-4 h-4 bg-coffee-200 rounded-full opacity-50"></div>
                  <div className="absolute top-1/3 -right-8 w-5 h-5 bg-cream-300 rounded-full opacity-60"></div>
                </div>
              </div>

              {/* Right Column - Coffee Types */}
              <div className="flex-1 space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-coffee-200 rounded-full flex items-center justify-center">
                      <Coffee className="h-6 w-6 text-coffee-700" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-coffee-900 mb-2">CAFFE LATTE</h3>
                    <p className="text-coffee-600 leading-relaxed">
                      Smooth espresso with steamed milk and light foam. Creamy texture with a delicate coffee flavor.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-coffee-200 rounded-full flex items-center justify-center">
                      <Coffee className="h-6 w-6 text-coffee-700" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-coffee-900 mb-2">CAFÉ AU LAIT</h3>
                    <p className="text-coffee-600 leading-relaxed">
                      Traditional French coffee with warm milk. Equal parts coffee and milk for a balanced, comforting drink.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-coffee-200 rounded-full flex items-center justify-center">
                      <Coffee className="h-6 w-6 text-coffee-700" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-coffee-900 mb-2">CAFÉ MOCHA</h3>
                    <p className="text-coffee-600 leading-relaxed">
                      Rich chocolate and espresso with steamed milk. Indulgent blend perfect for chocolate lovers.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Continental Dishes Section */}
        <ContinentalDishesSection onOpenCart={() => setIsCartModalOpen(true)} />
      
       {/* Main Content */}
       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
         {/* Menu Section Header */}
         <div className="text-center mb-16">
           <div className="inline-flex items-center justify-center w-16 h-16 bg-coffee-100 rounded-full mb-6">
             <Coffee className="h-8 w-8 text-coffee-600" />
           </div>
           <h2 className="text-4xl md:text-5xl font-bold text-coffee-900 mb-4">
             Our Menu
           </h2>
           <p className="text-xl text-coffee-600 max-w-2xl mx-auto mb-8">
             Discover our carefully crafted beverages and treats, made with love and the finest ingredients
           </p>
           
           {/* Search and Filter Section */}
           <div className="max-w-4xl mx-auto">
             <div className="flex flex-col sm:flex-row gap-4 mb-8">
               <div className="flex-1">
                 <SearchInput
                   value={searchTerm}
                   onChange={(e) => setSearchTerm(e.target.value)}
                   placeholder="Search for your favorite drink or pastry..."
                 />
               </div>
               <div className="flex flex-wrap gap-2 justify-center">
                 {categories.map(category => (
                   <Button
                     key={category}
                     variant={selectedCategory === category ? 'coffee' : 'outline'}
                     size="small"
                     onClick={() => setSelectedCategory(category)}
                   >
                     {category}
                   </Button>
                 ))}
               </div>
             </div>
           </div>
         </div>
         
         {/* Menu Grid with Enhanced Layout */}
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {filteredItems.map(item => (
             <Card.MenuItem
               key={item.id}
               item={item}
               onAddToCart={handleAddToCart}
               onRemoveFromCart={handleRemoveFromCart}
               cartQuantity={getCartQuantity(item.id)}
             />
           ))}
         </div>
         
         {filteredItems.length === 0 && (
           <div className="text-center py-16">
             <div className="inline-flex items-center justify-center w-20 h-20 bg-coffee-100 rounded-full mb-6">
               <Search className="h-10 w-10 text-coffee-400" />
             </div>
             <h3 className="text-2xl font-semibold text-coffee-900 mb-4">No items found</h3>
             <p className="text-lg text-coffee-500 mb-6">Try adjusting your search or filter criteria</p>
             <Button 
               variant="outline" 
               onClick={() => {
                 setSearchTerm('')
                 setSelectedCategory('All')
               }}
             >
               Clear Filters
             </Button>
           </div>
         )}
         
         {/* Menu Stats Section */}
         <div className="mt-16 bg-coffee-50 rounded-2xl p-8">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
             <div>
               <div className="text-3xl font-bold text-coffee-800 mb-2">{menuItems.length}</div>
               <div className="text-coffee-600">Menu Items</div>
             </div>
             <div>
               <div className="text-3xl font-bold text-coffee-800 mb-2">{categories.length}</div>
               <div className="text-coffee-600">Categories</div>
             </div>
             <div>
               <div className="text-3xl font-bold text-coffee-800 mb-2">4.8★</div>
               <div className="text-coffee-600">Customer Rating</div>
             </div>
           </div>
         </div>
       </main>

       {/* Testimonials Section */}
       <section className="bg-coffee-50 py-16 md:py-24">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           {/* Section Header */}
           <div className="text-center mb-16">
             <div className="inline-flex items-center justify-center w-16 h-16 bg-coffee-100 rounded-full mb-6">
               <Star className="h-8 w-8 text-coffee-600" />
             </div>
             <h2 className="text-4xl md:text-5xl font-bold text-coffee-900 mb-4">
               What Our Customers Say
             </h2>
             <p className="text-xl text-coffee-600 max-w-2xl mx-auto">
               Don't just take our word for it. Here's what our amazing customers have to say about their experience at Brew & Bean.
             </p>
           </div>

           {/* Testimonials Grid */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {/* Testimonial 1 */}
             <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
               <div className="flex items-center mb-6">
                 <div className="w-12 h-12 bg-gradient-to-r from-coffee-400 to-coffee-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                   S
                 </div>
                 <div className="ml-4">
                   <h4 className="font-semibold text-coffee-900">Sarah Johnson</h4>
                   <div className="flex items-center">
                     {[...Array(5)].map((_, i) => (
                       <Star key={i} className="h-4 w-4 fill-current text-yellow-400" />
                     ))}
                   </div>
                 </div>
               </div>
               <p className="text-coffee-600 leading-relaxed mb-4">
                 "The best coffee shop in town! The atmosphere is cozy and the coffee is absolutely perfect. I come here every morning before work."
               </p>
               <div className="text-sm text-coffee-500 font-medium">Regular Customer</div>
             </div>

             {/* Testimonial 2 */}
             <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
               <div className="flex items-center mb-6">
                 <div className="w-12 h-12 bg-gradient-to-r from-coffee-400 to-coffee-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                   M
                 </div>
                 <div className="ml-4">
                   <h4 className="font-semibold text-coffee-900">Mike Chen</h4>
                   <div className="flex items-center">
                     {[...Array(5)].map((_, i) => (
                       <Star key={i} className="h-4 w-4 fill-current text-yellow-400" />
                     ))}
                   </div>
                 </div>
               </div>
               <p className="text-coffee-600 leading-relaxed mb-4">
                 "Amazing continental breakfast! The Eggs Benedict is to die for. Perfect place for weekend brunch with friends and family."
               </p>
               <div className="text-sm text-coffee-500 font-medium">Food Blogger</div>
             </div>

             {/* Testimonial 3 */}
             <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
               <div className="flex items-center mb-6">
                 <div className="w-12 h-12 bg-gradient-to-r from-coffee-400 to-coffee-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                   E
                 </div>
                 <div className="ml-4">
                   <h4 className="font-semibold text-coffee-900">Emily Rodriguez</h4>
                   <div className="flex items-center">
                     {[...Array(5)].map((_, i) => (
                       <Star key={i} className="h-4 w-4 fill-current text-yellow-400" />
                     ))}
                   </div>
                 </div>
               </div>
               <p className="text-coffee-600 leading-relaxed mb-4">
                 "The staff is incredibly friendly and the pastries are always fresh. My go-to spot for afternoon coffee and a sweet treat!"
               </p>
               <div className="text-sm text-coffee-500 font-medium">Local Resident</div>
             </div>

             {/* Testimonial 4 */}
             <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
               <div className="flex items-center mb-6">
                 <div className="w-12 h-12 bg-gradient-to-r from-coffee-400 to-coffee-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                   D
                 </div>
                 <div className="ml-4">
                   <h4 className="font-semibold text-coffee-900">David Kim</h4>
                   <div className="flex items-center">
                     {[...Array(5)].map((_, i) => (
                       <Star key={i} className="h-4 w-4 fill-current text-yellow-400" />
                     ))}
                   </div>
                 </div>
               </div>
               <p className="text-coffee-600 leading-relaxed mb-4">
                 "Perfect place to work remotely. Great WiFi, comfortable seating, and the cold brew keeps me energized all day long."
               </p>
               <div className="text-sm text-coffee-500 font-medium">Remote Worker</div>
             </div>

             {/* Testimonial 5 */}
             <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
               <div className="flex items-center mb-6">
                 <div className="w-12 h-12 bg-gradient-to-r from-coffee-400 to-coffee-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                   L
                 </div>
                 <div className="ml-4">
                   <h4 className="font-semibold text-coffee-900">Lisa Thompson</h4>
                   <div className="flex items-center">
                     {[...Array(5)].map((_, i) => (
                       <Star key={i} className="h-4 w-4 fill-current text-yellow-400" />
                     ))}
                   </div>
                 </div>
               </div>
               <p className="text-coffee-600 leading-relaxed mb-4">
                 "The avocado toast is incredible! Fresh ingredients and perfect presentation. This place has become my favorite breakfast spot."
               </p>
               <div className="text-sm text-coffee-500 font-medium">Health Enthusiast</div>
             </div>

             {/* Testimonial 6 */}
             <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
               <div className="flex items-center mb-6">
                 <div className="w-12 h-12 bg-gradient-to-r from-coffee-400 to-coffee-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                   A
                 </div>
                 <div className="ml-4">
                   <h4 className="font-semibold text-coffee-900">Alex Martinez</h4>
                   <div className="flex items-center">
                     {[...Array(5)].map((_, i) => (
                       <Star key={i} className="h-4 w-4 fill-current text-yellow-400" />
                     ))}
                   </div>
                 </div>
               </div>
               <p className="text-coffee-600 leading-relaxed mb-4">
                 "Outstanding service and quality! The baristas really know their craft. The latte art is beautiful and the taste is exceptional."
               </p>
               <div className="text-sm text-coffee-500 font-medium">Coffee Connoisseur</div>
             </div>
           </div>

           {/* Call to Action */}
           <div className="text-center mt-16">
             <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
               <h3 className="text-2xl font-bold text-coffee-900 mb-4">
                 Join Our Community
               </h3>
               <p className="text-coffee-600 mb-6">
                 Share your experience and become part of our growing community of coffee lovers.
               </p>
               <div className="flex flex-col sm:flex-row gap-4 justify-center">
                 <Button 
                   variant="coffee" 
                   size="large" 
                   className="shadow-lg hover:shadow-xl transition-shadow"
                   onClick={() => setIsBookingModalOpen(true)}
                 >
                   Book a Table
                 </Button>
                 <Button 
                   variant="outline" 
                   size="large" 
                   className="border-coffee-300 text-coffee-700 hover:bg-coffee-50 shadow-lg hover:shadow-xl transition-shadow"
                   onClick={() => setIsCartModalOpen(true)}
                 >
                   Order Now
                 </Button>
               </div>
             </div>
           </div>
         </div>
       </section>

            {/* Photo Gallery Section */}
        <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-coffee-900 mb-4">
              Our Coffee Shop
            </h2>
            <p className="text-xl text-coffee-600 max-w-2xl mx-auto">
              Take a visual journey through our cozy space, where every corner tells a story of warmth and community
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Large Featured Image */}
            <div className="md:col-span-2 lg:col-span-2">
              <div className="relative group overflow-hidden rounded-lg shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                  alt="Coffee shop interior" 
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-xl font-semibold">Cozy Interior</h3>
                  <p className="text-sm">Our welcoming space</p>
                </div>
              </div>
            </div>

            {/* Medium Image */}
            <div className="relative group overflow-hidden rounded-lg shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Coffee brewing" 
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3 className="text-lg font-semibold">Fresh Brewing</h3>
                <p className="text-sm">Artisan coffee</p>
              </div>
            </div>

            {/* Small Images */}
            <div className="relative group overflow-hidden rounded-lg shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Coffee beans" 
                className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-2 left-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3 className="text-sm font-semibold">Premium Beans</h3>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-lg shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Latte art" 
                className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-2 left-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3 className="text-sm font-semibold">Latte Art</h3>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-lg shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Pastries" 
                className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-2 left-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3 className="text-sm font-semibold">Fresh Pastries</h3>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-lg shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Coffee shop exterior" 
                className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-2 left-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3 className="text-sm font-semibold">Our Storefront</h3>
              </div>
            </div>
          </div>
        </div>
        </section>
        
        {/* Footer */}
      <footer className="bg-coffee-900 text-cream-100 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Coffee className="h-6 w-6 text-cream-300 mr-2" />
                <h4 className="text-lg font-semibold">Brew & Bean</h4>
              </div>
              <p className="text-cream-200 text-sm">
                Your neighborhood coffee shop serving the finest artisan coffee and fresh pastries.
              </p>
            </div>
            <div>
              <h5 className="font-semibold mb-3">Hours</h5>
              <div className="text-sm text-cream-200 space-y-1">
                <p>Monday - Friday: 6:00 AM - 8:00 PM</p>
                <p>Saturday - Sunday: 7:00 AM - 9:00 PM</p>
              </div>
            </div>
            <div>
              <h5 className="font-semibold mb-3">Contact</h5>
              <div className="text-sm text-cream-200 space-y-1">
                <p>123 Coffee Street</p>
                <p>City, State 12345</p>
                <p>(555) 123-4567</p>
              </div>
            </div>
          </div>
          <div className="border-t border-coffee-700 mt-8 pt-4 text-center text-sm text-cream-300">
            <p>&copy; 2024 Brew & Bean. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <BookingModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)} 
      />
      <CartModal 
        isOpen={isCartModalOpen} 
        onClose={() => setIsCartModalOpen(false)} 
      />
    </div>
  )
}
