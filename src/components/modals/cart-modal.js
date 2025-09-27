'use client'

import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { X, Plus, Minus, Trash2, ShoppingBag, CreditCard, MapPin, Clock } from 'lucide-react'
import { addToCart, removeFromCart, clearCart, updateQuantity } from '../../store/slices/cart-slice'
import Button from '../ui/Button'
import Image from 'next/image'

const CartModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch()
  const { items: cartItems, totalAmount, totalQuantity } = useSelector(state => state.cart)
  const [isCheckingOut, setIsCheckingOut] = React.useState(false)
  const [isOrderPlaced, setIsOrderPlaced] = React.useState(false)
  const [showCheckoutForm, setShowCheckoutForm] = React.useState(false)
  const [customerDetails, setCustomerDetails] = React.useState({
    name: '',
    email: '',
    phone: ''
  })

  const handleQuantityChange = (item, newQuantity) => {
    if (newQuantity <= 0) {
      dispatch(removeFromCart(item))
    } else {
      dispatch(updateQuantity({ id: item.id, quantity: newQuantity }))
    }
  }

  const handleRemoveItem = (item) => {
    dispatch(removeFromCart(item))
  }

  const handleClearCart = () => {
    dispatch(clearCart())
  }

  const handleCheckout = () => {
    setShowCheckoutForm(true)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setCustomerDetails(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmitOrder = (e) => {
    e.preventDefault()
    setIsCheckingOut(true)
    // Simulate checkout process
    setTimeout(() => {
      setIsCheckingOut(false)
      setIsOrderPlaced(true)
      dispatch(clearCart())
    }, 2000)
  }

  const handleClose = () => {
    setIsOrderPlaced(false)
    setShowCheckoutForm(false)
    setCustomerDetails({ name: '', email: '', phone: '' })
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-cream-200">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-coffee-100 rounded-full flex items-center justify-center mr-3">
              <ShoppingBag className="h-5 w-5 text-coffee-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-coffee-900">Your Order</h2>
              <p className="text-coffee-600">{totalQuantity} {totalQuantity === 1 ? 'item' : 'items'} in cart</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-cream-100 rounded-full transition-colors"
          >
            <X className="h-6 w-6 text-coffee-600" />
          </button>
        </div>

        {!isOrderPlaced ? (
          <div className="p-6">
            {cartItems.length === 0 ? (
              /* Empty Cart */
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-cream-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <ShoppingBag className="h-10 w-10 text-coffee-400" />
                </div>
                <h3 className="text-xl font-semibold text-coffee-900 mb-2">Your cart is empty</h3>
                <p className="text-coffee-600 mb-6">Add some delicious items to get started!</p>
                <Button
                  onClick={onClose}
                  variant="coffee"
                  className="bg-orange-600 hover:bg-orange-700"
                >
                  Continue Shopping
                </Button>
              </div>
            ) : showCheckoutForm ? (
              /* Checkout Form */
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-coffee-900 mb-2">Complete Your Order</h3>
                  <p className="text-coffee-600">Please provide your contact information for pickup</p>
                </div>

                <form onSubmit={handleSubmitOrder} className="space-y-6">
                  {/* Customer Details Form */}
                  <div className="bg-cream-50 rounded-lg p-6 space-y-4">
                    <h4 className="text-lg font-semibold text-coffee-900 mb-4">Contact Information</h4>
                    
                    <div>
                      <label className="block text-sm font-semibold text-coffee-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={customerDetails.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-cream-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="Enter your full name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-coffee-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={customerDetails.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-cream-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="your@email.com"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-coffee-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={customerDetails.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-cream-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  {/* Order Summary */}
                  <div className="bg-coffee-50 rounded-lg p-6 space-y-4">
                    <h4 className="text-lg font-semibold text-coffee-900">Order Summary</h4>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-coffee-600">
                        <span>Subtotal ({totalQuantity} items)</span>
                        <span>${totalAmount.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-coffee-600">
                        <span>Tax (8.5%)</span>
                        <span>${(totalAmount * 0.085).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-coffee-600">
                        <span>Service Fee</span>
                        <span>$2.50</span>
                      </div>
                      <div className="border-t border-coffee-200 pt-2">
                        <div className="flex justify-between text-lg font-bold text-coffee-900">
                          <span>Total</span>
                          <span>${(totalAmount + totalAmount * 0.085 + 2.50).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pickup Information */}
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                    <div className="flex items-start">
                      <MapPin className="h-5 w-5 text-orange-600 mr-3 mt-0.5" />
                      <div className="text-sm text-orange-800">
                        <div className="font-semibold mb-1">Pickup Information:</div>
                        <div className="text-orange-700">
                          • Orders are typically ready in 10-15 minutes<br/>
                          • Please arrive at: 123 Coffee Street<br/>
                          • Call (555) 123-4567 when you arrive
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-4">
                    <Button
                      type="button"
                      onClick={() => setShowCheckoutForm(false)}
                      variant="outline"
                      className="flex-1 border-coffee-300 text-coffee-700 hover:bg-coffee-50"
                    >
                      Back to Cart
                    </Button>
                    <Button
                      type="submit"
                      variant="coffee"
                      className="flex-1 bg-orange-600 hover:bg-orange-700"
                      disabled={isCheckingOut}
                    >
                      {isCheckingOut ? (
                        <div className="flex items-center justify-center">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                          Processing...
                        </div>
                      ) : (
                        <div className="flex items-center justify-center">
                          <CreditCard className="h-4 w-4 mr-2" />
                          Place Order
                        </div>
                      )}
                    </Button>
                  </div>
                </form>
              </div>
            ) : (
              /* Cart Items */
              <div className="space-y-6">
                {/* Cart Items List */}
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center space-x-4 p-4 bg-cream-50 rounded-lg">
                      {/* Item Image */}
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>
                      
                      {/* Item Details */}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-coffee-900 truncate">{item.name}</h4>
                        <p className="text-sm text-coffee-600 truncate">{item.description}</p>
                        <div className="text-lg font-bold text-coffee-800">${item.price}</div>
                      </div>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleQuantityChange(item, item.quantity - 1)}
                          className="w-8 h-8 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition-colors flex items-center justify-center"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center font-semibold text-coffee-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(item, item.quantity + 1)}
                          className="w-8 h-8 rounded-full bg-green-100 text-green-600 hover:bg-green-200 transition-colors flex items-center justify-center"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      
                      {/* Remove Button */}
                      <button
                        onClick={() => handleRemoveItem(item)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Order Summary */}
                <div className="bg-coffee-50 rounded-lg p-6 space-y-4">
                  <h3 className="text-lg font-semibold text-coffee-900">Order Summary</h3>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-coffee-600">
                      <span>Subtotal ({totalQuantity} items)</span>
                      <span>${totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-coffee-600">
                      <span>Tax (8.5%)</span>
                      <span>${(totalAmount * 0.085).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-coffee-600">
                      <span>Service Fee</span>
                      <span>$2.50</span>
                    </div>
                    <div className="border-t border-coffee-200 pt-2">
                      <div className="flex justify-between text-lg font-bold text-coffee-900">
                        <span>Total</span>
                        <span>${(totalAmount + totalAmount * 0.085 + 2.50).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Delivery Information */}
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-orange-600 mr-3 mt-0.5" />
                    <div className="text-sm text-orange-800">
                      <div className="font-semibold mb-1">Pickup Information:</div>
                      <div className="text-orange-700">
                        • Orders are typically ready in 10-15 minutes<br/>
                        • Please arrive at: 123 Coffee Street<br/>
                        • Call (555) 123-4567 when you arrive
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <Button
                    onClick={handleClearCart}
                    variant="outline"
                    className="flex-1 border-red-300 text-red-700 hover:bg-red-50"
                  >
                    Clear Cart
                  </Button>
                  <Button
                    onClick={handleCheckout}
                    variant="coffee"
                    className="flex-1 bg-orange-600 hover:bg-orange-700"
                    disabled={isCheckingOut}
                  >
                    {isCheckingOut ? (
                      <div className="flex items-center justify-center">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Processing...
                      </div>
                    ) : (
                      <div className="flex items-center justify-center">
                        <CreditCard className="h-4 w-4 mr-2" />
                        Checkout
                      </div>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Order Confirmation */
          <div className="p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-coffee-900 mb-4">Order Placed Successfully!</h3>
            <p className="text-coffee-600 mb-6">
              Thank you for your order! We're preparing your items and will notify you when they're ready for pickup.
            </p>
            
            <div className="bg-cream-50 rounded-lg p-4 mb-6">
              <div className="text-sm text-coffee-600 mb-2">Order Details:</div>
              <div className="font-semibold text-coffee-900">
                Order #{Math.floor(Math.random() * 10000)} • Total: ${(totalAmount + totalAmount * 0.085 + 2.50).toFixed(2)}
              </div>
              <div className="text-sm text-coffee-600 mt-2">
                Customer: {customerDetails.name}<br/>
                Email: {customerDetails.email}<br/>
                Phone: {customerDetails.phone}<br/>
                Estimated pickup time: 10-15 minutes
              </div>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
              <div className="flex items-start">
                <Clock className="h-5 w-5 text-orange-600 mr-3 mt-0.5" />
                <div className="text-sm text-orange-800">
                  <div className="font-semibold mb-1">Next Steps:</div>
                  <div className="text-orange-700">
                    • We'll send you a text when your order is ready<br/>
                    • Please arrive at: 123 Coffee Street<br/>
                    • Call (555) 123-4567 when you arrive
                  </div>
                </div>
              </div>
            </div>

            <Button
              onClick={handleClose}
              variant="coffee"
              className="bg-orange-600 hover:bg-orange-700"
            >
              Close
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default CartModal
