import React from "react";
import { Link, useLocation } from "wouter";
import { Home, ShoppingBag, User, LogOut } from "lucide-react";
import { useMock } from "@/lib/store";
import { cn } from "@/lib/utils";

export function MobileLayout({ children, showNav = true }: { children: React.ReactNode; showNav?: boolean }) {
  return (
    <div className="min-h-screen bg-neutral-100 flex justify-center">
      <div className="w-full max-w-[480px] bg-background shadow-2xl min-h-screen relative flex flex-col">
        <main className="flex-1 overflow-y-auto hide-scrollbar pb-20">
          {children}
        </main>
        {showNav && <BottomNav />}
      </div>
    </div>
  );
}

function BottomNav() {
  const [location] = useLocation();
  const { cart } = useMock();

  const isActive = (path: string) => location === path;

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center z-50">
      <Link href="/app/home">
        <button className={cn("flex flex-col items-center gap-1", isActive("/app/home") ? "text-primary" : "text-gray-400")}>
          <Home size={24} strokeWidth={isActive("/app/home") ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Home</span>
        </button>
      </Link>
      
      <Link href="/app/cart">
        <button className={cn("flex flex-col items-center gap-1 relative", isActive("/app/cart") ? "text-primary" : "text-gray-400")}>
          <div className="relative">
            <ShoppingBag size={24} strokeWidth={isActive("/app/cart") ? 2.5 : 2} />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium">Cart</span>
        </button>
      </Link>
      
      <Link href="/app/profile">
        <button className={cn("flex flex-col items-center gap-1", isActive("/app/profile") ? "text-primary" : "text-gray-400")}>
          <User size={24} strokeWidth={isActive("/app/profile") ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Profile</span>
        </button>
      </Link>
    </div>
  );
}

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { logout } = useMock();

  const navItems = [
    { label: "Dashboard", path: "/admin/dashboard", icon: Home },
    { label: "Users", path: "/admin/users", icon: User },
    { label: "Food Items", path: "/admin/food", icon: ShoppingBag },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
        <div className="p-6 border-b border-gray-100">
          <h1 className="text-2xl font-bold text-primary">Quick Bite</h1>
          <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Admin Panel</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <div className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors",
                location === item.path 
                  ? "bg-primary/10 text-primary font-medium" 
                  : "text-gray-600 hover:bg-gray-50"
              )}>
                <item.icon size={20} />
                <span>{item.label}</span>
              </div>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={logout}
            className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg w-full transition-colors"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-8 md:px-12 sticky top-0 z-10">
          <div className="md:hidden">Quick Bite Admin</div>
          <div className="ml-auto flex items-center gap-4">
            <span className="text-sm font-medium text-gray-700">Admin User</span>
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
              A
            </div>
          </div>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
