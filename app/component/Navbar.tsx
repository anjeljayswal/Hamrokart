"use client";
import { useState } from "react";
import {
  Menu,
  X,
  Search,
  ShoppingCart,
  Heart,
  User,
} from "lucide-react";

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-blue-100 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-indigo-600">
              ShopNow
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition"
            >
              Home
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition"
            >
              Shop
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition"
            >
              Categories
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition"
            >
              Deals
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition"
            >
              Contact
            </a>
          </div>

          {/* Right Section */}
          <div className="hidden md:flex items-center gap-4">
            
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="border rounded-full border-gray-300 py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <Search
                size={18}
                className="absolute left-3 top-2.5 text-gray-400"
              />
            </div>

            {/* Wishlist */}
            <button className="text-gray-700 hover:text-indigo-600">
              <Heart size={22} />
            </button>

            {/* Cart */}
            <button className="relative text-gray-700 hover:text-indigo-600">
              <ShoppingCart size={22} />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                3
              </span>
            </button>

            {/* Profile */}
            <button className="text-gray-700 hover:text-indigo-600">
              <User size={22} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t shadow-sm">
          <div className="px-4 py-4 space-y-4">
            
            {/* Mobile Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-full border rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <Search
                size={18}
                className="absolute left-3 top-2.5 text-gray-400"
              />
            </div>

            {/* Links */}
            <a
              href="#"
              className="block text-gray-700 hover:text-indigo-600"
            >
              Home
            </a>

            <a
              href="#"
              className="block text-gray-700 hover:text-indigo-600"
            >
              Shop
            </a>

            <a
              href="#"
              className="block text-gray-700 hover:text-indigo-600"
            >
              Categories
            </a>

            <a
              href="#"
              className="block text-gray-700 hover:text-indigo-600"
            >
              Deals
            </a>

            <a
              href="#"
              className="block text-gray-700 hover:text-indigo-600"
            >
              Contact
            </a>

            {/* Mobile Icons */}
            <div className="flex items-center gap-6 pt-2">
              <button className="text-gray-700 hover:text-indigo-600">
                <Heart size={22} />
              </button>

              <button className="relative text-gray-700 hover:text-indigo-600">
                <ShoppingCart size={22} />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  3
                </span>
              </button>

              <button className="text-gray-700 hover:text-indigo-600">
                <User size={22} />
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;