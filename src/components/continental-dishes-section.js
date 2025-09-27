'use client'

import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Utensils, Star, Clock, Plus, Minus } from 'lucide-react'
import { addToCart, removeFromCart } from '../store/slices/cart-slice'
import ContinentalDishesModal from './modals/continental-dishes-modal'
import Image from 'next/image'

const ContinentalDishesSection = ({ onOpenCart }) => {
  const dispatch = useDispatch()
  const { items: menuItems } = useSelector(state => state.menu)
  const { items: cartItems } = useSelector(state => state.cart)
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  // Filter continental dishes
  const continentalDishes = menuItems.filter(item => item.category === 'Continental Dishes')
  
  // Get featured dishes (first 6)
  const featuredDishes = continentalDishes.slice(0, 6)
  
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

  return (
    <section className="bg-gradient-to-br from-orange-50 to-red-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-6">
            <Utensils className="h-8 w-8 text-orange-600" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-coffee-900 mb-4">
            Continental Delights
          </h2>
          <p className="text-xl text-coffee-600 max-w-3xl mx-auto mb-8">
            Experience authentic European cuisine with our carefully crafted continental dishes. 
            From classic French recipes to Italian favorites, each dish tells a story of tradition and flavor.
          </p>
          
          {/* Stats */}
          <div className="flex justify-center space-x-8 mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{continentalDishes.length}</div>
              <div className="text-sm text-coffee-600">Continental Dishes</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">4.9★</div>
              <div className="text-sm text-coffee-600">Customer Rating</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">15</div>
              <div className="text-sm text-coffee-600">Prep Time (min)</div>
            </div>
          </div>
        </div>

        {/* Featured Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {featuredDishes.map((dish) => (
            <div key={dish.id} className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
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
                <div className="absolute top-4 right-4">
                  <div className="bg-white/95 backdrop-blur-sm px-3 py-2 rounded-full shadow-lg">
                    <span className="text-lg font-bold text-orange-600">${dish.price}</span>
                  </div>
                </div>
                
                {/* Rating badge */}
                <div className="absolute top-4 left-4">
                  <div className="bg-white/95 backdrop-blur-sm px-3 py-2 rounded-full shadow-lg flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                    <span className="text-sm font-semibold text-coffee-700">4.8</span>
                  </div>
                </div>
                
                {/* Preparation time */}
                <div className="absolute bottom-4 left-4">
                  <div className="bg-white/95 backdrop-blur-sm px-3 py-2 rounded-full shadow-lg flex items-center">
                    <Clock className="h-4 w-4 text-coffee-600 mr-1" />
                    <span className="text-sm font-semibold text-coffee-700">15 min</span>
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-coffee-900 mb-2">{dish.name}</h3>
                <p className="text-coffee-600 text-sm leading-relaxed mb-4">{dish.description}</p>
                
                {/* Ingredients preview */}
                <div className="mb-4">
                  <div className="text-sm text-coffee-500 mb-2">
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
                        onClick={() => handleRemoveFromCart(dish)}
                        className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition-colors shadow-md"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                    )}
                    {getCartQuantity(dish.id) > 0 && (
                      <span className="text-sm font-bold text-coffee-700 min-w-[24px] text-center bg-coffee-100 px-2 py-1 rounded">
                        {getCartQuantity(dish.id)}
                      </span>
                    )}
                    <button
                      onClick={() => handleAddToCart(dish)}
                      className="p-2 rounded-full bg-orange-100 text-orange-600 hover:bg-orange-200 transition-colors shadow-md"
                    >
                      <Plus className="h-4 w-4" />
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

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-coffee-900 mb-4">
              Explore All Continental Dishes
            </h3>
            <p className="text-coffee-600 mb-6">
              Discover our full menu of authentic continental cuisine, featuring traditional recipes 
              from across Europe, prepared with the finest ingredients and culinary expertise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors shadow-lg hover:shadow-xl"
              >
                Explore All Continental Dishes
              </button>
              <button 
                onClick={() => onOpenCart && onOpenCart()}
                className="border-2 border-orange-300 text-orange-700 px-8 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors shadow-lg hover:shadow-xl"
              >
                View Cart
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Continental Dishes Modal */}
      <ContinentalDishesModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onOpenCart={onOpenCart}
      />
    </section>
  )
}

export default ContinentalDishesSection
