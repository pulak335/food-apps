'use client'

import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { X, Search, Filter, Utensils, Star, Clock, Plus, Minus, Trash2 } from 'lucide-react'
import { addToCart, removeFromCart, updateQuantity } from '../../store/slices/cart-slice'
import Button from '../ui/Button'
import Image from 'next/image'

const ContinentalDishesModal = ({ isOpen, onClose, onOpenCart }) => {
  const dispatch = useDispatch()
  const { items: menuItems } = useSelector(state => state.menu)
  const { items: cartItems } = useSelector(state => state.cart)
  
  const [searchTerm, setSearchTerm] = useState('')
  const [priceFilter, setPriceFilter] = useState('all')
  const [sortBy, setSortBy] = useState('name')
  
  // Filter continental dishes
  const continentalDishes = menuItems.filter(item => item.category === 'Continental Dishes')
  
  const getCartQuantity = (itemId) => {
    const cartItem = cartItems.find(item => item.id === itemId)
    return cartItem ? cartItem.quantity : 0
  }
  
  const handleAddToCart = (item) => {
    dispatch(addToCart(item))
    // Just add to cart without opening modal
  }
  
  const handleRemoveFromCart = (item) => {
    dispatch(removeFromCart(item))
  }

  const handleQuantityChange = (item, newQuantity) => {
    if (newQuantity <= 0) {
      dispatch(removeFromCart(item))
    } else {
      dispatch(updateQuantity({ id: item.id, quantity: newQuantity }))
    }
  }
  
  // Filter and sort dishes
  const filteredDishes = continentalDishes
    .filter(dish => {
      const matchesSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           dish.description.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesPrice = priceFilter === 'all' || 
        (priceFilter === 'under-15' && dish.price < 15) ||
        (priceFilter === '15-20' && dish.price >= 15 && dish.price <= 20) ||
        (priceFilter === 'over-20' && dish.price > 20)
      
      return matchesSearch && matchesPrice
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'name':
        default:
          return a.name.localeCompare(b.name)
      }
    })

  const handleClose = () => {
    setSearchTerm('')
    setPriceFilter('all')
    setSortBy('name')
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-cream-200">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mr-3">
              <Utensils className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-coffee-900">All Continental Dishes</h2>
              <p className="text-coffee-600">{continentalDishes.length} authentic continental dishes available</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-cream-100 rounded-full transition-colors"
          >
            <X className="h-6 w-6 text-coffee-600" />
          </button>
        </div>

        {/* Search and Filter Bar */}
        <div className="p-6 border-b border-cream-200 bg-cream-50">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Input */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-coffee-400" />
                <input
                  type="text"
                  placeholder="Search continental dishes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-cream-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </div>
            
            {/* Price Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-coffee-600" />
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="px-3 py-2 border border-cream-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="all">All Prices</option>
                <option value="under-15">Under $15</option>
                <option value="15-20">$15 - $20</option>
                <option value="over-20">Over $20</option>
              </select>
            </div>
            
            {/* Sort */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-coffee-600">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-cream-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="name">Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
          
          {/* Results count */}
          <div className="mt-4 text-sm text-coffee-600">
            Showing {filteredDishes.length} of {continentalDishes.length} dishes
          </div>
        </div>

        {/* Dishes Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          {filteredDishes.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-cream-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="h-10 w-10 text-coffee-400" />
              </div>
              <h3 className="text-xl font-semibold text-coffee-900 mb-2">No dishes found</h3>
              <p className="text-coffee-600 mb-6">Try adjusting your search or filter criteria</p>
              <Button
                onClick={() => {
                  setSearchTerm('')
                  setPriceFilter('all')
                  setSortBy('name')
                }}
                variant="outline"
                className="border-coffee-300 text-coffee-700 hover:bg-coffee-50"
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDishes.map((dish) => (
                <div key={dish.id} className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  {/* Image Container */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Price badge */}
                    <div className="absolute top-3 right-3">
                      <div className="bg-white/95 backdrop-blur-sm px-3 py-2 rounded-full shadow-lg">
                        <span className="text-lg font-bold text-orange-600">${dish.price}</span>
                      </div>
                    </div>
                    
                    {/* Rating badge */}
                    <div className="absolute top-3 left-3">
                      <div className="bg-white/95 backdrop-blur-sm px-3 py-2 rounded-full shadow-lg flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                        <span className="text-sm font-semibold text-coffee-700">4.8</span>
                      </div>
                    </div>
                    
                    {/* Preparation time */}
                    <div className="absolute bottom-3 left-3">
                      <div className="bg-white/95 backdrop-blur-sm px-3 py-2 rounded-full shadow-lg flex items-center">
                        <Clock className="h-4 w-4 text-coffee-600 mr-1" />
                        <span className="text-sm font-semibold text-coffee-700">15 min</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-coffee-900 mb-2">{dish.name}</h3>
                    <p className="text-coffee-600 text-sm leading-relaxed mb-3">{dish.description}</p>
                    
                    {/* Ingredients preview */}
                    <div className="mb-4">
                      <div className="text-xs text-coffee-500 mb-2">
                        <span className="font-semibold">Key Ingredients:</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {dish.ingredients.slice(0, 3).map((ingredient, index) => (
                          <span key={index} className="bg-orange-100 text-orange-700 px-2 py-1 rounded text-xs font-medium">
                            {ingredient}
                          </span>
                        ))}
                        {dish.ingredients.length > 3 && (
                          <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded text-xs font-medium">
                            +{dish.ingredients.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {/* Add to cart section */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {getCartQuantity(dish.id) > 0 && (
                          <button
                            onClick={() => handleQuantityChange(dish, getCartQuantity(dish.id) - 1)}
                            className="w-7 h-7 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition-colors flex items-center justify-center"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                        )}
                        {getCartQuantity(dish.id) > 0 && (
                          <span className="text-sm font-bold text-coffee-700 min-w-[20px] text-center bg-coffee-100 px-2 py-1 rounded">
                            {getCartQuantity(dish.id)}
                          </span>
                        )}
                        <button
                          onClick={() => handleAddToCart(dish)}
                          className="w-7 h-7 rounded-full bg-orange-100 text-orange-600 hover:bg-orange-200 transition-colors flex items-center justify-center"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-lg font-bold text-coffee-900">${dish.price}</div>
                        <div className="text-xs text-coffee-500">per serving</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-cream-200 bg-cream-50">
          <div className="flex justify-between items-center">
            <div className="text-sm text-coffee-600">
              {filteredDishes.length} dishes available • Authentic continental cuisine
            </div>
            <div className="flex space-x-3">
              <Button
                onClick={handleClose}
                variant="outline"
                className="border-coffee-300 text-coffee-700 hover:bg-coffee-50"
              >
                Close
              </Button>
              <Button
                onClick={() => {
                  onOpenCart()
                  handleClose()
                }}
                variant="coffee"
                className="bg-orange-600 hover:bg-orange-700"
              >
                View Cart
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContinentalDishesModal
