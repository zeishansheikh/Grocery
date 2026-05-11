"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import AIImageSearch from "@/components/ui/AIImageSearch";

export default function Hero() {
  const [showAISearch, setShowAISearch] = useState(false);

  return (
    <>
      <section className="relative w-full rounded-[24px] overflow-hidden h-[600px] flex items-center shadow-level-1">
        <Image
          alt="Hero Background"
          fill
          priority
          className="absolute inset-0 w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjOKyAmSeC2FPPF2VIHtHuLnUY4B-314a3NeSCvKiku2Nrptz8Y-wIcqreJrQ0LGBmL6W-ojf_pzBtGM7nGBxDLUuRF7S4JHMmBcWO4QgCJfAfKYH_mAG0TFnrcpMC3L7YebJQA8Vo0wDqjs17CW56DSMwMy4PLIMSKQbWNMTwVHHBxq65_GjIsQZpQHdwjnGoOKiAHd971WODOKHSK_LfAv-46yqq3G7wc9vSQJEuxJkswIbDofrpV_uT1MsB6zZrJBm70zn2Ufo"
        />
        <div className="absolute inset-0 bg-surface-bright/80 backdrop-blur-sm" />
        <div className="relative z-10 w-full max-w-3xl mx-auto text-center px-6">
          <h1 className="text-[32px] leading-[40px] tracking-[-0.02em] md:text-[48px] md:leading-[56px] font-heading font-bold text-primary mb-6">
            The Future of Shopping is Here
          </h1>
          <p className="text-[18px] leading-[28px] font-body text-text-secondary mb-10">
            Experience multi-mall orchestration with intelligent curation. Your personal luxury concierge.
          </p>

          {/* AI Search Bar */}
          <div className="relative w-full max-w-2xl mx-auto">
            <div className="flex items-center bg-[#FFFDF8] rounded-full shadow-level-2 border border-[#fedb99] p-2 pl-6">
              <span className="material-symbols-outlined text-[#735b25] mr-3">auto_awesome</span>
              <input
                className="w-full bg-transparent border-none outline-none focus:ring-0 text-[16px] leading-[24px] font-body text-text-primary placeholder-text-secondary"
                placeholder="Ask AI to find anything across all malls..."
                type="text"
              />
              {/* Camera Button */}
              <button
                onClick={() => setShowAISearch(true)}
                title="Search by Image"
                className="flex items-center gap-1.5 bg-[#fedb99] text-[#785f29] rounded-full px-4 py-3 text-[13px] font-heading font-semibold hover:bg-[#f5d08a] transition-colors mr-1 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]">photo_camera</span>
                <span className="hidden sm:inline">Image</span>
              </button>
              <Link
                href="/products"
                className="bg-primary text-white rounded-full px-6 py-3 text-[14px] leading-[20px] font-heading font-semibold hover:bg-[#6b7a3d] transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                Search
              </Link>
            </div>
          </div>

          {/* AI Badge */}
          <button
            onClick={() => setShowAISearch(true)}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-[#fedb99]/80 backdrop-blur-sm rounded-full text-[13px] font-body font-semibold text-[#785f29] hover:bg-[#fedb99] transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">photo_camera</span>
            Try AI Visual Search — upload any product photo
          </button>

          <div className="flex flex-wrap justify-center gap-3 mt-4">
            <Link href="/malls" className="px-4 py-2 bg-[#EDE6D6] text-text-secondary rounded-full text-[14px] font-heading font-semibold hover:bg-[#e3c282] hover:text-text-primary transition-colors">
              Explore Malls
            </Link>
            <Link href="/products" className="px-4 py-2 bg-[#EDE6D6] text-text-secondary rounded-full text-[14px] font-heading font-semibold hover:bg-[#e3c282] hover:text-text-primary transition-colors">
              New Arrivals
            </Link>
            <Link href="/products/1" className="px-4 py-2 bg-[#EDE6D6] text-text-secondary rounded-full text-[14px] font-heading font-semibold hover:bg-[#e3c282] hover:text-text-primary transition-colors">
              Trending Today
            </Link>
          </div>
        </div>
      </section>

      {/* AI Image Search Modal */}
      {showAISearch && <AIImageSearch onClose={() => setShowAISearch(false)} />}
    </>
  );
}
