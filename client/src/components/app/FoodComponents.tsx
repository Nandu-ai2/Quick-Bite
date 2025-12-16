import React from "react";
import { Star, Clock, Plus } from "lucide-react";
import { Product, Restaurant, useMock } from "@/lib/store";
import { motion } from "framer-motion";
import { Link } from "wouter";

export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <Link href={`/app/restaurant/${restaurant.id}`}>
      <motion.div 
        whileTap={{ scale: 0.98 }}
        className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
      >
        <div className="h-32 w-full relative">
          <img 
            src={restaurant.image} 
            alt={restaurant.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 shadow-sm">
            <Clock size={12} className="text-gray-500" />
            {restaurant.deliveryTime}
          </div>
        </div>
        <div className="p-3">
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-gray-900 line-clamp-1">{restaurant.name}</h3>
            <div className="flex items-center gap-1 bg-green-50 px-1.5 py-0.5 rounded text-green-700 text-xs font-bold">
              <Star size={10} fill="currentColor" />
              {restaurant.rating}
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-1 line-clamp-1">{restaurant.address}</p>
        </div>
      </motion.div>
    </Link>
  );
}

export function FoodCard({ product }: { product: Product }) {
  const { addToCart } = useMock();
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 flex gap-4"
    >
      <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>
      
      <div className="flex-1 flex flex-col justify-between py-1">
        <div>
          <h3 className="font-bold text-gray-900 text-sm line-clamp-1">{product.name}</h3>
          <p className="text-xs text-gray-500 line-clamp-2 mt-1">{product.description}</p>
        </div>
        
        <div className="flex justify-between items-center mt-2">
          <span className="font-bold text-primary">${product.price.toFixed(2)}</span>
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
          >
            <Plus size={16} strokeWidth={3} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export function CategoryPill({ active, label, onClick }: { active: boolean, label: string, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
        active 
          ? "bg-primary text-white shadow-lg shadow-primary/20" 
          : "bg-white text-gray-600 border border-gray-100"
      }`}
    >
      {label}
    </button>
  );
}
