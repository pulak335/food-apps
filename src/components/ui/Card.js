import React from 'react'
import { Star, Clock, DollarSign, Coffee, Thermometer } from 'lucide-react'
import Image from 'next/image'

const Card = ({ 
  children, 
  className = '',
  hover = true,
  ...props 
}) => {
  const baseClasses = 'bg-white rounded-lg shadow-md border border-cream-200'
  const hoverClasses = hover ? 'hover:shadow-lg transition-shadow duration-200' : ''
  
  return (
    <div className={`${baseClasses} ${hoverClasses} ${className}`} {...props}>
      {children}
    </div>
  )
}

const CardHeader = ({ children, className = '' }) => (
  <div className={`px-6 py-4 border-b border-cream-200 ${className}`}>
    {children}
  </div>
)

const CardContent = ({ children, className = '' }) => (
  <div className={`px-6 py-4 ${className}`}>
    {children}
  </div>
)

const CardFooter = ({ children, className = '' }) => (
  <div className={`px-6 py-4 border-t border-cream-200 ${className}`}>
    {children}
  </div>
)

// Coffee shop specific card components
const MenuItemCard = ({ item, onAddToCart, onRemoveFromCart, cartQuantity = 0 }) => {
  const isHotDrink = item.category === 'Coffee' || item.category === 'Tea'
  const isColdDrink = item.category === 'Cold Coffee' || item.category === 'Beverages'
  
  return (
    <Card className="overflow-hidden group hover:scale-105 transition-transform duration-300">
      <div className="aspect-w-16 aspect-h-9 bg-cream-100 relative overflow-hidden">
        <Image 
          src={item.image} 
          alt={item.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Temperature indicator */}
        {(isHotDrink || isColdDrink) && (
          <div className="absolute top-3 right-3">
            <div className={`p-2 rounded-full shadow-lg ${
              isHotDrink ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
            }`}>
              <Thermometer className="h-4 w-4" />
            </div>
          </div>
        )}
        
        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold shadow-lg ${
            item.category === 'Coffee' ? 'bg-coffee-100 text-coffee-800' :
            item.category === 'Cold Coffee' ? 'bg-blue-100 text-blue-800' :
            item.category === 'Tea' ? 'bg-green-100 text-green-800' :
            item.category === 'Pastries' ? 'bg-yellow-100 text-yellow-800' :
            item.category === 'Beverages' ? 'bg-purple-100 text-purple-800' :
            item.category === 'Continental Dishes' ? 'bg-orange-100 text-orange-800' :
            item.category === 'Healthy Options' ? 'bg-emerald-100 text-emerald-800' :
            'bg-pink-100 text-pink-800'
          }`}>
            {item.category === 'Coffee' && <Coffee className="h-3 w-3 mr-1" />}
            {item.category}
          </span>
        </div>
        
        {/* Price badge */}
        <div className="absolute bottom-3 right-3">
          <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-lg">
            <span className="text-lg font-bold text-coffee-800">${item.price}</span>
          </div>
        </div>
      </div>
      
      <CardContent className="p-6">
        <div className="mb-3">
          <h3 className="text-xl font-bold text-coffee-900 mb-2">{item.name}</h3>
          <p className="text-coffee-600 text-sm leading-relaxed">{item.description}</p>
        </div>
        
        {/* Size and ingredients */}
        <div className="mb-4">
          {item.size && (
            <div className="flex items-center text-sm text-coffee-500 mb-2">
              <span className="font-semibold">Size:</span>
              <span className="ml-2 bg-coffee-100 px-2 py-1 rounded text-xs">{item.size}</span>
            </div>
          )}
          <div className="text-sm text-coffee-500">
            <span className="font-semibold">Ingredients:</span>
            <div className="mt-1 flex flex-wrap gap-1">
              {item.ingredients.slice(0, 3).map((ingredient, index) => (
                <span key={index} className="bg-cream-200 px-2 py-1 rounded text-xs">
                  {ingredient}
                </span>
              ))}
              {item.ingredients.length > 3 && (
                <span className="bg-cream-200 px-2 py-1 rounded text-xs">
                  +{item.ingredients.length - 3} more
                </span>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center text-sm text-coffee-500">
              <Star className="h-4 w-4 mr-1 fill-current text-yellow-400" />
              <span className="font-semibold">4.5</span>
            </div>
            <div className="flex items-center text-sm text-coffee-500">
              <Clock className="h-4 w-4 mr-1" />
              <span className="font-semibold">5 min</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {cartQuantity > 0 && (
              <button
                onClick={() => onRemoveFromCart(item)}
                className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition-colors shadow-md"
              >
                <span className="text-sm font-bold">-</span>
              </button>
            )}
            {cartQuantity > 0 && (
              <span className="text-sm font-bold text-coffee-700 min-w-[24px] text-center bg-coffee-100 px-2 py-1 rounded">
                {cartQuantity}
              </span>
            )}
            <button
              onClick={() => onAddToCart(item)}
              className="p-2 rounded-full bg-coffee-100 text-coffee-600 hover:bg-coffee-200 transition-colors shadow-md"
            >
              <span className="text-sm font-bold">+</span>
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

Card.Header = CardHeader
Card.Content = CardContent
Card.Footer = CardFooter
Card.MenuItem = MenuItemCard

export default Card
