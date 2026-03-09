import { motion } from "framer-motion";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Menu, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { clearCredentials } from '@/store/authSlice';
import { clearCart } from '@/store/cartSlice';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import CartSidebar from "@/components/CartSidebar";

export default function Navbar() {
  const totalQuantity = useSelector((state) => state.cart?.totalQuantity ?? 0);
  const authUser = useSelector((state) => state.auth?.user);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      setIsAuthenticated(Boolean(authUser || token));
    } catch (e) {
      setIsAuthenticated(false);
    }
    const onStorage = () => {
      try { setIsAuthenticated(Boolean(localStorage.getItem('token'))); } catch (e) { setIsAuthenticated(false); }
    };
    if (typeof window !== 'undefined') window.addEventListener('storage', onStorage);
    return () => {
      if (typeof window !== 'undefined') window.removeEventListener('storage', onStorage);
    };
  }, [authUser]);

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex justify-between items-center py-4 px-6 bg-[#f8f8fa] text-black sticky top-0 z-50"
    >
      {/* Brand */}
<Link to="/" className="flex items-center gap-2 ml-6">
  <img src="/logo2.png" alt="Style.in Logo" className="h-20 w-auto" />
  
</Link>


      {/* Search Bar (Desktop Only) */}
      <div className="hidden md:flex items-center gap-2 w-1/3">
        <div className="relative w-full">
          <Search
            className="absolute left-3 top-2.5 text-muted-foreground"
            size={18}
          />
          <Input
            placeholder="Search products..."
            className="pl-9 bg-muted/20 focus-visible:ring-1 focus-visible:ring-primary"
          />
        </div>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-6 font-medium">
        <Link to="/" className="hover:text-primary transition-colors">
          Home
        </Link>
        <Link to="/about" className="hover:text-primary transition-colors">
          About
        </Link>
        <Link to="/shop" className="hover:text-primary transition-colors">
          Shop
        </Link>
        
      </div>

      {/* ✅ Only One Cart Button (Sidebar) */}
      <div className="flex items-center gap-2">
        {isAuthenticated && <CartSidebar totalQuantity={totalQuantity} />}
        {/* Show username next to cart for authenticated users (desktop) */}
        {isAuthenticated && (
          <span className="ml-2 text-sm hidden md:inline">Hello, {authUser?.name}</span>
        )}
        {/* Signup or Profile dropdown (desktop) */}
        <div className="hidden md:flex items-center gap-2 ml-2">
          {!isAuthenticated ? (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">Login</Button>
              </Link>
              <Link to="/signup">
                <Button size="sm">Sign up</Button>
              </Link>
            </>
          ) : (
            <>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="sm" variant="ghost" className="flex items-center gap-2">
                    <ChevronDown size={14} />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onSelect={() => navigate('/profile')}>Profile</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={() => {
                    try { localStorage.removeItem('token') } catch (e) {};
                    dispatch(clearCredentials());
                    dispatch(clearCart());
                    setIsAuthenticated(false);
                    navigate('/');
                  }}>Logout</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          )}
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm" className="md:hidden">
              <Menu size={18} />
            </Button>
          </SheetTrigger>

          <SheetContent side="left" className="flex flex-col gap-6 mt-10 p-6">
            <Link to="/" className="text-lg font-medium hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/shop" className="text-lg font-medium hover:text-primary transition-colors">
              Shop
            </Link>
            <Link to="/about" className="text-lg font-medium hover:text-primary transition-colors">
              About
            </Link>
            {!isAuthenticated ? (
              // Show Login and Sign up links in mobile sheet for unauthenticated users
              <>
                <Link to="/login" className="text-lg font-medium hover:text-primary transition-colors">Login</Link>
                <Link to="/signup" className="text-lg font-medium hover:text-primary transition-colors">Sign up</Link>
              </>
            ) : (
              <>
                <div className="text-lg font-medium">Hello, {authUser?.name}</div>
                <a onClick={() => { try { localStorage.removeItem('token') } catch (e) {}; dispatch(clearCredentials()); dispatch(clearCart()); setIsAuthenticated(false); navigate('/'); }} className="text-lg font-medium hover:text-primary transition-colors cursor-pointer">Logout</a>
              </>
            )}

            {/* Mobile Search */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 text-muted-foreground" size={18} />
              <Input placeholder="Search products..." className="pl-9" />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </motion.nav>
  );
}
