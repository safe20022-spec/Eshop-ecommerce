import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingCart, ChevronDown, Sun, Moon, Menu, X, User as UserIcon, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useThemeStore } from '../../store/useThemeStore';
import { useCartStore } from '../../features/cart/store/useCartStore';
import { useAuthStore } from '../auth/store/useAuthStore';
import { useAuthInit } from '../auth/hooks/useAuthInit';
import { NavbarSkeleton } from './NavbarSkeleton';
import { useCart } from '../cart/hooks/useCart';

export const Navbar: React.FC = () => {
  const { isDarkMode, toggleTheme } = useThemeStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Auth Store Selectors & Hooks
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);
  const { isInitializing } = useAuthInit();

  // Cart Store Selectors
  const { totalItems } = useCart();
  const toggleCart = useCartStore((state) => state.toggleCart);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `transition-colors ${
      isActive
        ? 'text-red-600 dark:text-red-500 font-bold'
        : 'hover:text-red-600 dark:hover:text-red-500'
    }`;

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="w-full bg-white dark:bg-gray-900 transition-colors duration-300 py-4 px-4 sm:px-6 md:px-12 sticky top-0 z-50 shadow-sm dark:shadow-gray-800/50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Mobile Menu Button & Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close Mobile Menu' : 'Open Mobile Menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden text-gray-700 dark:text-gray-200 hover:text-red-600 dark:hover:text-red-500 transition-colors p-1 cursor-pointer"
          >
            {isMobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>

          <Link to="/" className="text-xl sm:text-2xl font-black tracking-wider text-red-600">
            ESHOP
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center space-x-6 lg:space-x-8 font-medium text-gray-700 dark:text-gray-200"
        >
          <NavLink to="/" className={navLinkClass}>Home</NavLink>
          <NavLink to="/shop" className={navLinkClass}>Shop</NavLink>
          <Link to="#" className="hover:text-red-600 dark:hover:text-red-500 transition-colors">About</Link>
          <Link to="#" className="hover:text-red-600 dark:hover:text-red-500 transition-colors">Blogs</Link>
          <div className="relative group flex items-center gap-1 hover:text-red-600 dark:hover:text-red-500 transition-colors">
            <span>Quick Links</span>
            <ChevronDown size={16} aria-hidden="true" />
          </div>
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-3 sm:space-x-5">

          <button
            type="button"
            onClick={toggleCart}
            aria-label={totalItems > 0 ? `Shopping Cart, ${totalItems} items` : 'Shopping Cart'}
            className="relative text-gray-700 dark:text-gray-200 hover:text-red-600 dark:hover:text-red-500 transition-colors p-1 cursor-pointer"
          >
            <ShoppingCart size={22} aria-hidden="true" />
            {totalItems > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                key={totalItems}
                aria-hidden="true"
                className="absolute -top-1 -right-2 bg-red-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
              >
                {totalItems > 99 ? '99+' : totalItems}
              </motion.span>
            )}
          </button>

          {/* Toggle Theme Button */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            aria-pressed={isDarkMode}
            className={`relative w-12 sm:w-14 h-6 sm:h-7 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
              isDarkMode ? 'bg-slate-700' : 'bg-amber-100'
            }`}
          >
            <motion.div
              className={`w-4 sm:w-5 h-4 sm:h-5 rounded-full flex items-center justify-center shadow-md ${
                isDarkMode ? 'bg-indigo-900 text-yellow-300' : 'bg-amber-400 text-white'
              }`}
              layout
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              style={{ marginLeft: isDarkMode ? 'auto' : '0' }}
            >
              {isDarkMode ? <Moon size={10} aria-hidden="true" /> : <Sun size={10} aria-hidden="true" />}
            </motion.div>
          </button>

          {/* Authentication Actions (Desktop & Tablet) */}
          <div className="hidden sm:flex items-center pl-2 border-l border-gray-200 dark:border-gray-700 min-w-[120px] justify-end">
            {isInitializing ? (
              <NavbarSkeleton />
            ) : isAuthenticated ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div
                    aria-hidden="true"
                    className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-400 flex items-center justify-center font-bold text-sm border border-red-200 dark:border-red-900"
                  >
                    {user?.name?.[0]?.toUpperCase() || <UserIcon size={16} />}
                  </div>
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-200 max-w-[100px] truncate">
                    {user?.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Logout"
                  aria-label="Logout"
                  className="text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-500 transition-colors p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
                >
                  <LogOut size={18} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="text-xs sm:text-sm font-bold bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors shadow-sm"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 mt-3 pt-4 pb-3 px-2"
          >
            <div className="flex flex-col space-y-3 font-medium text-gray-700 dark:text-gray-200">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-red-600 dark:hover:text-red-500 transition-colors py-1">Home</Link>
              <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-red-600 dark:hover:text-red-500 transition-colors py-1">Shop</Link>
              <Link to="#" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-red-600 dark:hover:text-red-500 transition-colors py-1">About</Link>
              <Link to="#" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-red-600 dark:hover:text-red-500 transition-colors py-1">Blogs</Link>
              <Link to="#" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-red-600 dark:hover:text-red-500 transition-colors py-1">Quick Links</Link>

              {/* Mobile Auth Options */}
              <div className="pt-3 border-t border-gray-100 dark:border-gray-800 sm:hidden">
                {isInitializing ? (
                  <div className="flex items-center gap-3 animate-pulse py-1">
                    <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700" />
                    <div className="w-24 h-4 bg-gray-200 dark:bg-gray-700 rounded-md" />
                  </div>
                ) : isAuthenticated ? (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        aria-hidden="true"
                        className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-400 flex items-center justify-center font-bold text-sm"
                      >
                        {user?.name?.[0]?.toUpperCase() || <UserIcon size={16} />}
                      </div>
                      <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                        {user?.name}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleLogout}
                      aria-label="Logout"
                      className="flex items-center gap-1 text-xs font-bold text-red-600 dark:text-red-500 bg-red-50 dark:bg-red-950/50 px-3 py-1.5 rounded-md cursor-pointer"
                    >
                      <LogOut size={14} aria-hidden="true" />
                      <span>Logout</span>
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-center text-sm font-bold bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition-colors w-full"
                  >
                    Sign In
                  </Link>
                )}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};