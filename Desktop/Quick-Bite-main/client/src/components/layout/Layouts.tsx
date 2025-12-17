import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { Home, ShoppingBag, User, LogOut, Menu, X } from "lucide-react";
import { useMock } from "@/lib/store";
import { cn } from "@/lib/utils";

/* =========================
   MOBILE USER LAYOUT
========================= */
export function MobileLayout({
  children,
  showNav = true,
}: {
  children: React.ReactNode;
  showNav?: boolean;
}) {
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
          <Home size={24} />
          <span className="text-[10px]">Home</span>
        </button>
      </Link>

      <Link href="/app/cart">
        <button className={cn("flex flex-col items-center gap-1 relative", isActive("/app/cart") ? "text-primary" : "text-gray-400")}>
          <ShoppingBag size={24} />
          {cart.length > 0 && (
            <span className="absolute -top-1 -right-2 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              {cart.length}
            </span>
          )}
          <span className="text-[10px]">Cart</span>
        </button>
      </Link>

      <Link href="/app/profile">
        <button className={cn("flex flex-col items-center gap-1", isActive("/app/profile") ? "text-primary" : "text-gray-400")}>
          <User size={24} />
          <span className="text-[10px]">Profile</span>
        </button>
      </Link>
    </div>
  );
}

/* =========================
   ADMIN LAYOUT (FIXED)
========================= */
export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { logout } = useMock();
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: "Dashboard", path: "/admin/dashboard", icon: Home },
    { label: "Users", path: "/admin/users", icon: User },
    { label: "Food Items", path: "/admin/food", icon: ShoppingBag },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      
      {/* MOBILE OVERLAY */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={cn(
          "fixed md:static z-50 top-0 left-0 h-full w-64 bg-white border-r border-gray-200 flex flex-col transform transition-transform",
          open ? "translate-x-0" : "-translate-x-full",
          "md:translate-x-0"
        )}
      >
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-primary">Quick Bite</h1>
            <p className="text-xs text-gray-500 uppercase mt-1">Admin Panel</p>
          </div>
          <button className="md:hidden" onClick={() => setOpen(false)}>
            <X />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <div
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer",
                  location === item.path
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                )}
              >
                <item.icon size={20} />
                {item.label}
              </div>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t">
          <button
            onClick={logout}
            className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg w-full"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-y-auto">
        {/* TOP BAR */}
        <header className="bg-white border-b h-16 flex items-center px-4 md:px-8 sticky top-0 z-10">
          <button className="md:hidden mr-4" onClick={() => setOpen(true)}>
            <Menu />
          </button>
          <span className="font-semibold">Admin Dashboard</span>
        </header>

        <div className="p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
