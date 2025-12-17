import React, { createContext, useContext, useState, useEffect } from "react";
import burgerImg from "@assets/generated_images/delicious_burger_promo.png";
import pizzaImg from "@assets/generated_images/fresh_pizza_promo.png";
import saladImg from "@assets/generated_images/healthy_salad_promo.png";
import sushiImg from "@assets/generated_images/sushi_platter_promo.png";
import biryaniImg from "@assets/generated_images/chicken_biryani_promo.png";
import butterChickenImg from "@assets/generated_images/butter_chicken_promo.png";
import dosaImg from "@assets/generated_images/masala_dosa_promo.png";
import samosaImg from "@assets/generated_images/samosa_platter_promo.png";
import paneerImg from "@assets/generated_images/paneer_tikka_promo.png";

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
    minOrder: 200,
    address: "123 Main St, Mumbai"
  },
  {
    id: "r2",
    name: "Pizza Hut",
    image: pizzaImg,
    rating: 4.2,
    deliveryTime: "30-40 min",
    minOrder: 300,
    address: "456 Broadway, Delhi"
  },
  {
    id: "r3",
    name: "Royal Biryani House",
    image: biryaniImg,
    rating: 4.8,
    deliveryTime: "35-45 min",
    minOrder: 250,
    address: "789 Park Ave, Hyderabad"
  },
  {
    id: "r4",
    name: "Spice Garden",
    image: butterChickenImg,
    rating: 4.7,
    deliveryTime: "30-40 min",
    minOrder: 400,
    address: "321 5th Ave, Bangalore"
  },
  {
    id: "r5",
    name: "South Indian Tiffin",
    image: dosaImg,
    rating: 4.6,
    deliveryTime: "20-30 min",
    minOrder: 150,
    address: "15 Temple St, Chennai"
  }
];

const INITIAL_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Classic Cheeseburger",
    description: "Juicy beef patty with cheddar cheese, lettuce, tomato, and special sauce.",
    price: 199,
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
    price: 399,
    image: pizzaImg,
    category: "Pizza",
    restaurantId: "r2",
    rating: 4.3,
    deliveryTime: "35 min"
  },
  {
    id: "p3",
    name: "Hyderabadi Chicken Biryani",
    description: "Aromatic basmati rice cooked with tender chicken and authentic spices.",
    price: 350,
    image: biryaniImg,
    category: "Indian",
    restaurantId: "r3",
    rating: 4.9,
    deliveryTime: "40 min"
  },
  {
    id: "p4",
    name: "Butter Chicken & Naan",
    description: "Creamy tomato curry with tender chicken pieces, served with garlic naan.",
    price: 450,
    image: butterChickenImg,
    category: "Indian",
    restaurantId: "r4",
    rating: 4.8,
    deliveryTime: "35 min"
  },
  {
    id: "p5",
    name: "Masala Dosa",
    description: "Crispy rice crepe filled with spiced potato mix, served with chutney and sambar.",
    price: 120,
    image: dosaImg,
    category: "South Indian",
    restaurantId: "r5",
    rating: 4.7,
    deliveryTime: "25 min"
  },
  {
    id: "p6",
    name: "Samosa Platter",
    description: "Crispy golden pastries filled with spiced potatoes and peas.",
    price: 80,
    image: samosaImg,
    category: "Snacks",
    restaurantId: "r5",
    rating: 4.6,
    deliveryTime: "20 min"
  },
  {
    id: "p7",
    name: "Paneer Tikka",
    description: "Marinated cottage cheese cubes grilled to perfection with veggies.",
    price: 280,
    image: paneerImg,
    category: "Indian",
    restaurantId: "r4",
    rating: 4.5,
    deliveryTime: "30 min"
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
