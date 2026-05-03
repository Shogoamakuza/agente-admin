"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X, Hexagon } from "lucide-react";
import Link from "next/link";

const navItems = [
  { label: "Productos", href: "#productos" },
  { label: "Arquitectura", href: "#arquitectura" },
  { label: "Compliance", href: "#compliance" },
  { label: "Contacto", href: "#contacto" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-4 mt-4">
        <div className="mx-auto max-w-7xl rounded-2xl border border-border/50 bg-glass backdrop-blur-xl">
          <nav className="flex items-center justify-between px-6 py-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-electric-blue/30 blur-lg rounded-full" />
                <Hexagon className="relative h-8 w-8 text-electric-blue" strokeWidth={1.5} />
              </div>
              <span className="font-semibold text-lg tracking-tight text-foreground">
                Mediaudit<span className="text-electric-blue">spheres</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-electric-blue group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Button
                className="bg-electric-blue hover:bg-electric-blue/90 text-primary-foreground font-medium rounded-xl px-6"
                onClick={() => window.open('https://wa.me/573227500157?text=Hola,%20deseo%20agendar%20una%20consultoría%20con%20Mediauditspheres', '_blank')}
              >
                Agendar Consultoría
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-foreground"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </nav>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="md:hidden overflow-hidden border-t border-border/50"
              >
                <div className="px-6 py-6 flex flex-col gap-4">
                  {navItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-muted-foreground hover:text-foreground transition-colors py-2"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Button
                    className="bg-electric-blue hover:bg-electric-blue/90 text-primary-foreground mt-2 rounded-xl w-full"
                    onClick={() => window.open('https://wa.me/573227500157?text=Hola,%20deseo%20agendar%20una%20consultoría%20con%20Mediauditspheres', '_blank')}
                  >
                    Agendar Consultoría
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  );
}
