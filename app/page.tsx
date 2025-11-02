"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen font-Montserrat flex flex-col bg-[#0a0a0a] text-gray-100 relative overflow-hidden">
      {/* --- Navbar --- */}
      <nav className="w-full fixed top-0 left-0 z-50 backdrop-blur-md bg-[#0a0a0a]/80 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="text-xl font-semibold text-white tracking-tight"
          >
            FutureDesks
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
            <Link href="#" className="hover:text-white transition-colors">
              Docs
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Dashboard
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Invoice
            </Link>
            <Link href="/login">
              <Button
                size="sm"
                className="relative overflow-hidden bg-white text-black font-medium hover:text-white transition-all group"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10">Login</span>
              </Button>
            </Link>
            <Link href="/sign-in">
              <Button
                size="sm"
                className="relative overflow-hidden bg-white text-black font-medium hover:text-white transition-all group"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10">Sign In</span>
              </Button>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-white transition"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col gap-4 px-6 py-4 border-t border-gray-800 bg-[#0a0a0a]/90">
            <Link href="#" className="hover:text-white text-gray-300 transition-colors">
              Docs
            </Link>
            <Link href="#" className="hover:text-white text-gray-300 transition-colors">
              Dashboard
            </Link>
            <Link href="#" className="hover:text-white text-gray-300 transition-colors">
              Invoice
            </Link>
            <Link href="/login">
              <Button
                size="sm"
                className="relative w-full overflow-hidden bg-white text-black font-medium hover:text-white transition-all group"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10">Login</span>
              </Button>
            </Link>
            <Link href="/sign-in">
              <Button
                size="sm"
                className="relative w-full overflow-hidden bg-white text-black font-medium hover:text-white transition-all group"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10">Sign In</span>
              </Button>
            </Link>
          </div>
        )}
      </nav>

      {/* --- Hero Section --- */}
      <main className="flex flex-col items-center justify-center text-center px-6 py-32 md:py-44">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="flex justify-center items-center mb-3">
            <div className="w-2 h-2 rounded-full bg-blue-500 mr-2" />
            <p className="text-sm text-gray-400">
              New Feature: Real-time Inventory Insights →
            </p>
          </div>

          <h1 className="text-5xl md:text-6xl font-semibold mb-6 tracking-tight">
            The Foundation for your{" "}
            <span className="text-white">Inventory System</span>
          </h1>

          <p className="text-gray-400 text-lg mb-10 leading-relaxed">
            A beautifully designed inventory management platform you can
            customize, extend, and build upon. Start here and make it your own —
            modern, fast, and scalable.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/sign-in">
              <Button
                size="lg"
                className="relative overflow-hidden bg-white text-black font-semibold hover:text-white transition-all group"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10">Get Started</span>
              </Button>
            </Link>

            <Link href="#">
              <Button
                size="lg"
                className="relative overflow-hidden bg-white text-black font-semibold hover:text-white transition-all group"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10">View Dashboard</span>
              </Button>
            </Link>
          </div>
        </motion.div>
      </main>

      {/* --- Footer --- */}
      <footer className="absolute bottom-6 left-0 w-full text-center text-sm text-gray-500">
        © {new Date().getFullYear()} FutureDesks • Built for Modern Businesses
      </footer>
    </div>
  );
}
