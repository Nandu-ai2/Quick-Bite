import React, { useState } from "react";
import { Link, useRoute } from "wouter";
import { useMock } from "@/lib/store";
import { MobileLayout } from "@/components/layout/Layouts";
import { FoodCard, RestaurantCard, CategoryPill } from "@/components/app/FoodComponents";
import { Search, MapPin, ChevronRight, Plus, Minus, Trash2, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import bannerImg from "@assets/generated_images/delicious_burger_promo.png"; // Use burger as banner for now

export function HomePage() {
  const { products,restaurants, user } = useMock();
  const [activeCategory, setActiveCategory] = useState("All");
  
  const categories = ["All", "Indian", "South Indian", "Burger", "Pizza", "Snacks", "Drinks"];
  
  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <MobileLayout>
      {/* Header */}
      <header className="px-6 py-4 bg-white sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
          <MapPin size={14} className="text-primary" />
          <span>Delivering to</span>
        </div>
        <div className="flex items-center gap-1 font-bold text-gray-900">
          Home, 123 Street <ChevronRight size={16} className="text-primary" />
        </div>
        
        <div className="mt-4 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search food or restaurants..." 
            className="w-full bg-gray-100 rounded-lg py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </header>

      <div className="p-6 space-y-8">
        {/* Banner */}
        <div className="relative rounded-2xl overflow-hidden h-40 shadow-lg group">
          <img src={bannerImg} alt="Promo" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent p-6 flex flex-col justify-center text-white">
            <span className="text-sm font-bold text-primary mb-1">Special Offer</span>
            <h2 className="text-2xl font-bold leading-tight w-2/3">Get 50% OFF<br/>on First Order</h2>
          </div>
        </div>

        {/* Categories */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg">Categories</h3>
            <span className="text-primary text-sm font-medium">See All</span>
          </div>
          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
            {categories.map(cat => (
              <CategoryPill 
                key={cat} 
                label={cat} 
                active={activeCategory === cat} 
                onClick={() => setActiveCategory(cat)} 
              />
            ))}
          </div>
        </div>

        {/* Popular Restaurants */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg">Popular Restaurants</h3>
          </div>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 -mx-6 px-6">
            {restaurants.map(rest => (
              <div key={rest.id} className="w-64 flex-shrink-0">
                <RestaurantCard restaurant={rest} />
              </div>
            ))}
          </div>
        </div>

        {/* Popular Food */}
        <div>
          <h3 className="font-bold text-lg mb-4">Popular Food</h3>
          <div className="space-y-4">
            {filteredProducts.map(product => (
              <FoodCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}

export function RestaurantPage() {
  const [, params] = useRoute("/app/restaurant/:id");
  const { restaurants, products } = useMock();
  const restaurant = restaurants.find(r => r.id === params?.id);
  
  if (!restaurant) return null;

  const restaurantProducts = products.filter(p => p.restaurantId === restaurant.id);

  return (
    <MobileLayout showNav={false}>
      <div className="relative h-64">
        <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
        <Link href="/app/home">
          <button className="absolute top-4 left-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md">
            <ArrowLeft size={20} />
          </button>
        </Link>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-20 text-white">
          <h1 className="text-3xl font-bold mb-2">{restaurant.name}</h1>
          <p className="opacity-90">{restaurant.address} • {restaurant.deliveryTime}</p>
        </div>
      </div>

      <div className="bg-white rounded-t-3xl -mt-6 relative px-6 py-8 min-h-[500px]">
        <h2 className="font-bold text-xl mb-6">Menu</h2>
        <div className="space-y-4">
          {restaurantProducts.map(product => (
            <FoodCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </MobileLayout>
  );
}

export function CartPage() {
  const { cart, updateCartQuantity, removeFromCart, clearCart } = useMock();
  
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = 40;
  const total = subtotal + deliveryFee;

  return (
    <MobileLayout>
      <header className="px-6 py-4 bg-white sticky top-0 z-10 shadow-sm flex items-center gap-4">
        <Link href="/app/home">
          <button><ArrowLeft size={24} /></button>
        </Link>
        <h1 className="font-bold text-xl">My Cart</h1>
      </header>

      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center p-6">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-gray-400">
            <Search size={32} />
          </div>
          <h2 className="text-xl font-bold mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-8">Go explore some delicious food!</p>
          <Link href="/app/home">
            <button className="bg-primary text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-primary/30">
              Browse Food
            </button>
          </Link>
        </div>
      ) : (
        <div className="p-6 pb-32">
          <div className="space-y-4 mb-8">
            {cart.map(item => (
              <motion.div 
                layout
                key={item.id} 
                className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4"
              >
                <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-sm line-clamp-1">{item.name}</h3>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-500">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="flex justify-between items-end">
                    <span className="font-bold text-primary">₹{(item.price * item.quantity).toFixed(0)}</span>
                    <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                      <button 
                        onClick={() => updateCartQuantity(item.id, -1)}
                        className="w-6 h-6 bg-white rounded shadow-sm flex items-center justify-center text-gray-600"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateCartQuantity(item.id, 1)}
                        className="w-6 h-6 bg-primary text-white rounded shadow-sm flex items-center justify-center"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 space-y-3">
            <div className="flex justify-between text-gray-500 text-sm">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(0)}</span>
            </div>
            <div className="flex justify-between text-gray-500 text-sm">
              <span>Delivery Fee</span>
              <span>₹{deliveryFee.toFixed(0)}</span>
            </div>
            <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>₹{total.toFixed(0)}</span>
            </div>
          </div>

          <button 
            onClick={() => {
              alert("Order Placed Successfully!");
              clearCart();
            }}
            className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/30 mt-6"
          >
            Checkout
          </button>
        </div>
      )}
    </MobileLayout>
  );
}

export function ProfilePage() {
  const { user, logout } = useMock();
  return (
    <MobileLayout>
       <header className="px-6 py-4 bg-white sticky top-0 z-10 shadow-sm flex items-center gap-4">
        <h1 className="font-bold text-xl">My Profile</h1>
      </header>
      <div className="p-6">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-2xl font-bold">
            {user?.name.charAt(0)}
          </div>
          <div>
            <h2 className="font-bold text-lg">{user?.name}</h2>
            <p className="text-gray-500 text-sm">{user?.email}</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
             <span>My Orders</span>
             <ChevronRight size={16} className="text-gray-400" />
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
             <span>Addresses</span>
             <ChevronRight size={16} className="text-gray-400" />
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
             <span>Payment Methods</span>
             <ChevronRight size={16} className="text-gray-400" />
          </div>
        </div>

        <button 
          onClick={logout}
          className="w-full mt-12 border border-red-200 text-red-500 font-bold py-3 rounded-xl hover:bg-red-50"
        >
          Log Out
        </button>
      </div>
    </MobileLayout>
  )
}
