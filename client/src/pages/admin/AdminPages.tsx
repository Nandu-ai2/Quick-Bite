import React, { useState } from "react";
import { AdminLayout } from "@/components/layout/Layouts";
import { useMock } from "@/lib/store";
import { Trash2, Plus, Search } from "lucide-react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function AdminDashboard() {
  const { users, products, restaurants } = useMock();

  const stats = [
    { label: "Total Users", value: users.length, color: "bg-blue-500" },
    { label: "Total Foods", value: products.length, color: "bg-green-500" },
    { label: "Restaurants", value: restaurants.length, color: "bg-orange-500" },
    { label: "Total Orders", value: "154", color: "bg-purple-500" },
  ];

  return (
    <AdminLayout>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
            <h3 className="text-3xl font-bold">{stat.value}</h3>
            <div className={`h-1 w-full mt-4 rounded-full ${stat.color} opacity-20`}>
              <div className={`h-full w-2/3 rounded-full ${stat.color}`} />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-bold text-lg mb-4">Recent Activity</h3>
        <p className="text-gray-500 text-sm">No recent activity to display.</p>
      </div>
    </AdminLayout>
  );
}

export function AdminUsers() {
  const { users, deleteUser } = useMock();
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Users Management</h2>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <Input 
            placeholder="Search users..." 
            className="pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 font-semibold text-sm text-gray-600">Name</th>
              <th className="px-6 py-4 font-semibold text-sm text-gray-600">Email</th>
              <th className="px-6 py-4 font-semibold text-sm text-gray-600">Role</th>
              <th className="px-6 py-4 font-semibold text-sm text-gray-600 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredUsers.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                      {user.name.charAt(0)}
                    </div>
                    <span className="font-medium">{user.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-500">{user.email}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    user.role === 'admin' 
                      ? "bg-purple-100 text-purple-700" 
                      : "bg-green-100 text-green-700"
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => deleteUser(user.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export function AdminFood() {
  const { products, deleteProduct, addProduct, restaurants } = useMock();
  const [isAdding, setIsAdding] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    
    // In a real app we'd handle file upload properly
    // Here we'll just pick a random image from our existing set if none provided
    // or use a placeholder
    
    addProduct({
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      price: parseFloat(formData.get("price") as string),
      category: formData.get("category") as string,
      restaurantId: formData.get("restaurantId") as string,
      deliveryTime: "30-40 min",
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=500" // Placeholder
    });
    setIsAdding(false);
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Food Items</h2>
        <Dialog open={isAdding} onOpenChange={setIsAdding}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus size={18} className="mr-2" /> Add Food
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Food Item</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>Food Name</Label>
                <Input name="name" required />
              </div>
              <div>
                <Label>Description</Label>
                <Textarea name="description" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Price (₹)</Label>
                  <Input name="price" type="number" step="0.01" required />
                </div>
                <div>
                  <Label>Category</Label>
                  <Input name="category" placeholder="Burger, Pizza..." required />
                </div>
              </div>
              <div>
                <Label>Restaurant</Label>
                <select name="restaurantId" className="w-full rounded-md border border-input px-3 py-2 text-sm">
                  {restaurants.map(r => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
              </div>
              <Button type="submit" className="w-full bg-primary">Save Product</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <motion.div 
            layout
            key={product.id}
            className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 group"
          >
            <div className="h-40 relative overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <button 
                onClick={() => deleteProduct(product.id)}
                className="absolute top-2 right-2 bg-white/90 p-2 rounded-full text-red-500 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold line-clamp-1">{product.name}</h3>
                <span className="font-bold text-primary">₹{product.price}</span>
              </div>
              <p className="text-gray-500 text-xs line-clamp-2">{product.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </AdminLayout>
  );
}
