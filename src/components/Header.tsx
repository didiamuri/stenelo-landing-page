"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100"
    >  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Stenelo</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-gray-600 hover:text-primary transition-colors"
            >
              Fonctionnalités
            </a>
            <a
              href="#advantages"
              className="text-gray-600 hover:text-primary transition-colors"
            >
              Avantages
            </a>
            <a
              href="#testimonials"
              className="text-gray-600 hover:text-primary transition-colors"
            >
              Témoignages
            </a>
            <a
              href="#pricing"
              className="text-gray-600 hover:text-primary transition-colors"
            >
              Tarifs
            </a>
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#demo"
              className="text-gray-700 hover:text-primary font-medium transition-colors"
            >
              Connexion
            </a>
            <a
              href="#hero"
              className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
            >
              Essayer gratuitement
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden py-4 border-t border-gray-100 overflow-hidden"
            >
              <nav className="flex flex-col gap-4">
              <a
                href="#features"
                className="text-gray-600 hover:text-primary transition-colors"
              >
                Fonctionnalités
              </a>
              <a
                href="#advantages"
                className="text-gray-600 hover:text-primary transition-colors"
              >
                Avantages
              </a>
              <a
                href="#testimonials"
                className="text-gray-600 hover:text-primary transition-colors"
              >
                Témoignages
              </a>
              <a
                href="#pricing"
                className="text-gray-600 hover:text-primary transition-colors"
              >
                Tarifs
              </a>
              <div className="flex flex-col gap-3 pt-4 border-t border-gray-100">
                <a
                  href="#demo"
                  className="text-gray-700 hover:text-primary font-medium transition-colors"
                >
                  Connexion
                </a>
                <a
                  href="#hero"
                  className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg font-medium transition-colors text-center"
                >
                  Essayer gratuitement
                </a>
              </div>
            </nav>
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
