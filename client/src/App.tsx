import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { MockProvider } from "@/lib/store";
import NotFound from "@/pages/not-found";

// Auth Pages
import { LandingPage, LoginPage, SignupPage } from "@/pages/auth/AuthPages";

// App Pages
import { HomePage, RestaurantPage, CartPage, ProfilePage } from "@/pages/app/AppPages";

// Admin Pages
import { AdminDashboard, AdminUsers, AdminFood } from "@/pages/admin/AdminPages";

function Router() {
  return (
    <Switch>
      {/* Auth Routes */}
      <Route path="/" component={LandingPage} />
      <Route path="/auth/login" component={LoginPage} />
      <Route path="/auth/signup" component={SignupPage} />

      {/* App Routes */}
      <Route path="/app/home" component={HomePage} />
      <Route path="/app/restaurant/:id" component={RestaurantPage} />
      <Route path="/app/cart" component={CartPage} />
      <Route path="/app/profile" component={ProfilePage} />

      {/* Admin Routes */}
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/users" component={AdminUsers} />
      <Route path="/admin/food" component={AdminFood} />

      {/* Fallback */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MockProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </MockProvider>
    </QueryClientProvider>
  );
}

export default App;
