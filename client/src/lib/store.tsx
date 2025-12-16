import React, { createContext, useContext, useState, useEffect } from "react";
import burgerImg from "@assets/generated_images/delicious_burger_promo.png";
import pizzaImg from "@assets/generated_images/fresh_pizza_promo.png";
import saladImg from "@assets/generated_images/healthy_salad_promo.png";
import sushiImg from "@assets/generated_images/sushi_platter_promo.png";

// Types
export type UserRole = "admin" | "customer";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  restaurantId: string;
  rating: number;
  deliveryTime: string;
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  deliveryTime: string;
  minOrder: number;
  address: string;
}

export interface CartItem extends Product {
  quantity: number;
}

interface MockContextType {
  user: User | null;
  users: User[]; // For admin to see
  products: Product[];
  restaurants: Restaurant[];
  cart: CartItem[];
  login: (email: string, role: UserRole) => void;
  signup: (name: string, email: string, phone: string, password: string) => void;
  logout: () => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
  addProduct: (product: Omit<Product, "id">) => void;
  deleteProduct: (id: string) => void;
  deleteUser: (id: string) => void;
}

const MockContext = createContext<MockContextType | undefined>(undefined);

// Initial Data
const INITIAL_RESTAURANTS: Restaurant[] = [
  {
    id: "r1",
    name: "Burger King",
    image: burgerImg,
    rating: 4.5,
    deliveryTime: "25-30 min",
    minOrder: 10,
    address: "123 Main St, New York"
  },
  {
    id: "r2",
    name: "Pizza Hut",
    image: pizzaImg,
    rating: 4.2,
    deliveryTime: "30-40 min",
    minOrder: 15,
    address: "456 Broadway, New York"
  },
  {
    id: "r3",
    name: "Healthy Eats",
    image: saladImg,
    rating: 4.8,
    deliveryTime: "20-25 min",
    minOrder: 12,
    address: "789 Park Ave, New York"
  },
  {
    id: "r4",
    name: "Sushi Master",
    image: sushiImg,
    rating: 4.9,
    deliveryTime: "40-50 min",
    minOrder: 20,
    address: "321 5th Ave, New York"
  }
];

const INITIAL_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Classic Cheeseburger",
    description: "Juicy beef patty with cheddar cheese, lettuce, tomato, and special sauce.",
    price: 8.99,
    image: burgerImg,
    category: "Burger",
    restaurantId: "r1",
    rating: 4.5,
    deliveryTime: "25 min"
  },
  {
    id: "p2",
    name: "Pepperoni Feast",
    description: "Classic pepperoni pizza with mozzarella cheese and tomato sauce.",
    price: 14.99,
    image: pizzaImg,
    category: "Pizza",
    restaurantId: "r2",
    rating: 4.3,
    deliveryTime: "35 min"
  },
  {
    id: "p3",
    name: "Greek Salad",
    description: "Fresh cucumbers, tomatoes, olives, and feta cheese with olive oil dressing.",
    price: 9.99,
    image: saladImg,
    category: "Salad",
    restaurantId: "r3",
    rating: 4.7,
    deliveryTime: "20 min"
  },
  {
    id: "p4",
    name: "Sushi Platter",
    description: "Assorted sushi rolls including salmon, tuna, and california rolls.",
    price: 24.99,
    image: sushiImg,
    category: "Sushi",
    restaurantId: "r4",
    rating: 4.9,
    deliveryTime: "45 min"
  }
];

const INITIAL_USERS: User[] = [
  { id: "u1", name: "John Doe", email: "user@demo.com", role: "customer", phone: "+1 234 567 8900" },
  { id: "u2", name: "Admin User", email: "admin@demo.com", role: "admin", phone: "+1 987 654 3210" }
];

export function MockProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [restaurants] = useState<Restaurant[]>(INITIAL_RESTAURANTS);
  const [cart, setCart] = useState<CartItem[]>([]);

  const login = (email: string, role: UserRole) => {
    // Simple mock login
    const foundUser = users.find(u => u.email === email && u.role === role);
    if (foundUser) {
      setUser(foundUser);
    } else {
      // Allow login as demo user if not found for prototype convenience
      const newUser = { 
        id: Math.random().toString(), 
        name: role === 'admin' ? "Admin Demo" : "User Demo", 
        email, 
        role,
        phone: "+1 555 000 0000"
      };
      setUsers([...users, newUser]);
      setUser(newUser);
    }
  };

  const signup = (name: string, email: string, phone: string, password: string) => {
    const newUser: User = {
      id: Math.random().toString(),
      name,
      email,
      phone,
      role: "customer"
    };
    setUsers([...users, newUser]);
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
    setCart([]);
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        return { ...item, quantity: Math.max(0, item.quantity + delta) };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const clearCart = () => setCart([]);

  const addProduct = (product: Omit<Product, "id">) => {
    const newProduct = { ...product, id: Math.random().toString() };
    setProducts(prev => [...prev, newProduct]);
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const deleteUser = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  return (
    <MockContext.Provider value={{
      user,
      users,
      products,
      restaurants,
      cart,
      login,
      signup,
      logout,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      addProduct,
      deleteProduct,
      deleteUser
    }}>
      {children}
    </MockContext.Provider>
  );
}

export function useMock() {
  const context = useContext(MockContext);
  if (!context) {
    throw new Error("useMock must be used within a MockProvider");
  }
  return context;
}
