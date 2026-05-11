"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const { user, logout, loading } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-surface-bright border-b border-outline-variant shadow-sm w-full">
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto h-20">
        {/* Brand */}
        <div className="flex items-center gap-4">
          <Image
            alt="Novamart Logo"
            width={40}
            height={40}
            className="h-10 w-auto object-contain"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1QB42KZNTgwtlTmy8qyx-x6GHcUvG18iWVujoq5eqFxGoEnQBV7bZVvI4Ec-BizWHOH5KaR7R8I5RLQWoi5BHNJBuYihrnHWVzwQf8KuZcJZqi-t4S8XQ4aNqhCoPMi33cbXd0ZTg5lXXR0Z0aVOPvqdp8O8KLPWzxJgdJDLJlyaOoEuVKPTP2d3uCVLFri6C7jB4g6-a6TnppfyEefYInNWYEsS7nZK8LzOPKslo9_ku7TBqxiVSQ7rtMgr1IV2uPZcrSJeGhxs"
          />
          <Link
            href="/"
            className="text-[32px] leading-[40px] tracking-[-0.01em] font-heading font-bold text-primary"
          >
            Novamart
          </Link>
        </div>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            className="text-primary border-b-2 border-primary pb-1 text-[14px] leading-[20px] tracking-[0.02em] font-heading font-semibold"
            href="/"
          >
            Home
          </Link>
          <Link
            className="text-text-secondary text-[14px] leading-[20px] tracking-[0.02em] font-heading font-semibold hover:text-primary transition-colors duration-200"
            href="/malls"
          >
            Malls
          </Link>
          <Link
            className="text-text-secondary text-[14px] leading-[20px] tracking-[0.02em] font-heading font-semibold hover:text-primary transition-colors duration-200"
            href="/products"
          >
            Search
          </Link>
          <Link
            className="text-text-secondary text-[14px] leading-[20px] tracking-[0.02em] font-heading font-semibold hover:text-primary transition-colors duration-200"
            href="/malls/grand-atrium"
          >
            Showcase
          </Link>
        </nav>

        {/* Action Icons */}
        <div className="flex items-center gap-4 text-text-secondary">
          <Link href="/products" className="hover:text-primary transition-colors duration-200">
            <span className="material-symbols-outlined">search</span>
          </Link>
          <button className="hover:text-primary transition-colors duration-200">
            <span className="material-symbols-outlined">favorite</span>
          </button>
          <button className="hover:text-primary transition-colors duration-200 relative">
            <span className="material-symbols-outlined">shopping_cart</span>
            <span className="absolute -top-1 -right-1 bg-[#ba1a1a] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              3
            </span>
          </button>

          {/* Auth Button / User Menu */}
          {loading ? (
            <div className="w-9 h-9 rounded-full bg-stone animate-pulse" />
          ) : user ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-2 hover:text-primary transition-colors duration-200"
              >
                {user.photoURL ? (
                  <Image
                    src={user.photoURL}
                    alt={user.displayName || "User"}
                    width={36}
                    height={36}
                    className="w-9 h-9 rounded-full object-cover border-2 border-primary/20"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white text-sm font-bold">
                    {(user.displayName || user.email || "U").charAt(0).toUpperCase()}
                  </div>
                )}
              </button>

              {/* Dropdown Menu */}
              {menuOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-ivory rounded-card shadow-level-2 border border-stone/50 overflow-hidden z-50">
                  <div className="px-5 py-4 border-b border-stone/50">
                    <p className="font-heading font-bold text-text-primary text-sm truncate">
                      {user.displayName || "User"}
                    </p>
                    <p className="text-text-secondary text-xs mt-0.5 truncate font-body">
                      {user.email}
                    </p>
                  </div>
                  <div className="p-2">
                    <Link
                      href="/profile"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body text-text-secondary hover:bg-beige hover:text-primary transition-all"
                    >
                      <span className="material-symbols-outlined text-[20px]">person</span>
                      My Profile
                    </Link>
                    <Link
                      href="/orders"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body text-text-secondary hover:bg-beige hover:text-primary transition-all"
                    >
                      <span className="material-symbols-outlined text-[20px]">receipt_long</span>
                      My Orders
                    </Link>
                    <button
                      onClick={async () => {
                        await logout();
                        setMenuOpen(false);
                      }}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body text-red-600 hover:bg-red-50 transition-all w-full"
                    >
                      <span className="material-symbols-outlined text-[20px]">logout</span>
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/auth"
              className="flex items-center gap-2 bg-primary hover:bg-primary-deep text-white text-sm font-heading font-semibold px-4 h-9 rounded-button transition-all duration-200 shadow-level-1 hover:shadow-level-2"
            >
              <span className="material-symbols-outlined text-[18px]">login</span>
              <span className="hidden sm:inline">Sign In</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
