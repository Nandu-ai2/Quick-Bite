import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { useMock } from "@/lib/store";
import { motion } from "framer-motion";
import { ArrowRight, ChefHat, User } from "lucide-react";
import logo from "@assets/generated_images/quick_bite_app_logo.png";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-primary flex flex-col items-center justify-center p-6 text-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="z-10 flex flex-col items-center text-center"
      >
        <div className="w-32 h-32 bg-white rounded-3xl shadow-2xl flex items-center justify-center mb-8 rotate-12">
          <img src={logo} alt="Quick Bite" className="w-24 h-24 object-contain -rotate-12" />
        </div>
        
        <h1 className="text-4xl font-bold mb-2 tracking-tight">Quick Bite</h1>
        <p className="text-white/80 mb-12 text-lg">Delicious food, delivered fast.</p>
        
        <div className="w-full max-w-xs space-y-4">
          <Link href="/auth/login?role=customer">
            <button className="w-full bg-white text-primary font-bold py-4 rounded-xl shadow-lg hover:bg-neutral-50 transition-colors flex items-center justify-center gap-2 mb-4">
              <User size={20} />
              Continue as Customer
            </button>
          </Link>
          
          <Link href="/auth/login?role=admin">
            <button className="w-full bg-black/20 backdrop-blur-sm text-white font-bold py-4 rounded-xl border border-white/20 hover:bg-black/30 transition-colors flex items-center justify-center gap-2">
              <ChefHat size={20} />
              Admin Access
            </button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export function LoginPage() {
  const [location, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const role = (searchParams.get("role") as "admin" | "customer") || "customer";
  
  const { login } = useMock();
  const [email, setEmail] = useState(role === "admin" ? "admin@demo.com" : "user@demo.com");
  const [password, setPassword] = useState("password");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      login(email, role);
      setLoading(false);
      setLocation(role === "admin" ? "/admin/dashboard" : "/app/home");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col p-8 justify-center max-w-md mx-auto">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
        <p className="text-gray-500">
          Sign in to your {role === "admin" ? "admin dashboard" : "account"}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
        >
          {loading ? "Signing in..." : "Sign In"}
          {!loading && <ArrowRight size={20} />}
        </button>
      </form>

      {role === "customer" && (
        <p className="text-center mt-8 text-gray-500">
          Don't have an account?{" "}
          <Link href="/auth/signup">
            <span className="text-primary font-bold cursor-pointer">Sign Up</span>
          </Link>
        </p>
      )}
    </div>
  );
}

export function SignupPage() {
  const [, setLocation] = useLocation();
  const { signup } = useMock();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    setLoading(true);
    
    setTimeout(() => {
      signup(
        formData.get("name") as string,
        formData.get("email") as string,
        formData.get("phone") as string,
        formData.get("password") as string
      );
      setLoading(false);
      setLocation("/app/home");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col p-8 justify-center max-w-md mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
        <p className="text-gray-500">Start ordering delicious food today</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          <input name="name" type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-primary" required />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input name="email" type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-primary" required />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
          <input name="phone" type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-primary" required />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <input name="password" type="password" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-primary" required />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all mt-4"
        >
          {loading ? "Creating Account..." : "Sign Up"}
        </button>
      </form>

      <p className="text-center mt-6 text-gray-500">
        Already have an account?{" "}
        <Link href="/auth/login?role=customer">
          <span className="text-primary font-bold cursor-pointer">Sign In</span>
        </Link>
      </p>
    </div>
  );
}
