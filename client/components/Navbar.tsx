"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plane, Menu, X, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { navbarData } from "@/lib/data";
import { toast } from "sonner";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleClick = (message: string) => {
    toast.info(message, {position: "top-right"})
  }

  return (
    <nav className="fixed top-0 w-full z-50 border-b bg-background/90 backdrop-blur-md shadow-sm">
      <div className="container px-4 sm:px-6 md:px-10 lg:px-16 py-2.5 mx-auto flex items-center justify-between">
        <Link
          href="/"
          className="group flex items-center gap-2.5 transition-transform duration-300 hover:scale-105"
        >
          <div className="bg-primary p-2 shadow-lg shadow-primary/20 group-hover:rotate-12 transition-transform duration-500">
            <Plane className="text-white w-5 h-5 fill-white" />
          </div>
          <span className="text-xl tracking-tight font-bold">
            AERO<span className="text-primary italic">EDIT</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
          {navbarData.navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="px-2 lg:px-4 py-2 text-xs lg:text-sm font-bold hover:text-primary transition-all duration-300 relative group"
            >
              {link.name}
              <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-2 lg:space-x-3">
          <Button
            variant="ghost"
            className="hidden cursor-pointer sm:flex text-xs lg:text-sm px-4 lg:px-6 py-2 font-bold hover:text-primary hover:bg-primary/5 transition-all"
            onClick={() =>
              handleClick(
                "As per instruction I have not implemented authentication",
              )
            }
          >
            Login
          </Button>
          <Button
            className="cursor-pointer editorial-gradient px-4 lg:px-6 py-2 text-xs lg:text-sm font-bold"
            onClick={() =>
              handleClick(
                "As per instruction I have not implemented authentication",
              )
            }
          >
            Sign Up
          </Button>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-foreground active:scale-95 transition-transform"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-x-0 top-16 h-screen bg-background z-40 transition-all duration-500 md:hidden flex flex-col p-8 space-y-6 shadow-2xl",
          mobileMenuOpen
            ? "translate-x-0 opacity-100 "
            : "translate-x-full opacity-0 ",
        )}
      >
        <div className="flex flex-col space-y-2 pt-4">
          <p className="text-sm font-bold tracking-widest text-primary uppercase mb-4 opacity-50">
            Navigation
          </p>
          {navbarData.navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-lg font-medium border-b border-border/40 py-5 transition-colors hover:text-primary"
            >
              {link.name}
              <ChevronRight size={18} className="text-primary/50" />
            </Link>
          ))}
        </div>

        <div className="pt-8 flex flex-col space-y-4">
          <Button
            variant="outline"
            className="w-full h-14 text-base font-bold rounded-xl border-2"
          >
            Login
          </Button>
          <Button className="w-full h-14 text-base font-bold editorial-gradient text-white rounded-xl shadow-lg shadow-primary/20">
            Join Membership
          </Button>
        </div>
      </div>
    </nav>
  );
}
