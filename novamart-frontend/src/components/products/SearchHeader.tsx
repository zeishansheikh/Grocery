"use client";

import Link from "next/link";
import { useState } from "react";
import AIImageSearch from "@/components/ui/AIImageSearch";

export default function SearchHeader() {
  const [showAISearch, setShowAISearch] = useState(false);

  return (
    <>
      <nav className="bg-surface-bright border-b border-outline-variant shadow-sm w-full sticky top-0 z-50">
        <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto h-20">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[24px]">shopping_bag</span>
            </div>
            <Link className="text-[32px] leading-[40px] tracking-[-0.01em] font-heading font-bold text-primary" href="/">
              Novamart
            </Link>
          </div>

          {/* Search Bar with Camera */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8 relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-text-secondary">auto_awesome</span>
            </div>
            <input
              className="block w-full pl-12 pr-28 py-3 bg-[#F7F3EB] border-transparent rounded-xl text-text-primary focus:border-primary focus:ring-1 focus:outline-none focus:ring-primary shadow-[0_0_15px_rgba(254,219,153,0.3)] transition-all"
              placeholder="Ask AI: Find best rice under 5000..."
              type="text"
              defaultValue="Best rice under 5000"
            />
            <div className="absolute inset-y-0 right-0 pr-1 flex items-center gap-1">
              {/* Camera Icon */}
              <button
                onClick={() => setShowAISearch(true)}
                title="Search by Image"
                className="p-2 text-text-secondary hover:text-primary transition-colors rounded-lg hover:bg-[#fedb99]"
              >
                <span className="material-symbols-outlined text-[20px]">photo_camera</span>
              </button>
              <button className="bg-[#735b25] text-white p-2 rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">search</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-6 items-center h-full">
              <Link className="text-text-secondary font-heading font-semibold text-[14px] hover:text-primary transition-colors" href="/malls">Malls</Link>
              <Link className="text-primary border-b-2 border-primary pb-1 font-heading font-semibold text-[14px]" href="/products">Search</Link>
              <Link className="text-text-secondary font-heading font-semibold text-[14px] hover:text-primary transition-colors" href="/malls/grand-atrium">Showcase</Link>
            </div>
            <div className="flex gap-4 items-center">
              {/* Mobile Camera */}
              <button onClick={() => setShowAISearch(true)} className="md:hidden text-text-secondary hover:text-primary transition-colors">
                <span className="material-symbols-outlined">photo_camera</span>
              </button>
              <button className="text-text-secondary hover:text-primary transition-colors duration-200">
                <span className="material-symbols-outlined text-[24px]">favorite</span>
              </button>
              <button className="text-text-secondary hover:text-primary transition-colors duration-200 relative">
                <span className="material-symbols-outlined text-[24px]">shopping_cart</span>
                <span className="absolute -top-1 -right-1 bg-[#ba1a1a] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">3</span>
              </button>
              <button className="text-text-secondary hover:text-primary transition-colors duration-200">
                <span className="material-symbols-outlined text-[24px]">account_circle</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {showAISearch && <AIImageSearch onClose={() => setShowAISearch(false)} />}
    </>
  );
}
