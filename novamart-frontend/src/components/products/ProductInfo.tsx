export default function ProductInfo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="bg-[#FFFDF8] p-8 rounded-card shadow-level-1 flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-[12px] leading-[16px] font-body font-bold text-[#735b25] tracking-widest uppercase mb-2 block">
              The Grand Atrium Mall
            </span>
            <h1 className="text-[32px] leading-[40px] tracking-[-0.01em] font-heading font-semibold text-text-primary leading-tight">
              Heritage Leather Tote
            </h1>
          </div>
          <button className="text-outline hover:text-[#ba1a1a] transition-colors p-2 rounded-full hover:bg-[#faf3e3]">
            <span className="material-symbols-outlined text-[28px]">
              favorite_border
            </span>
          </button>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[32px] leading-[40px] tracking-[-0.02em] font-heading font-bold text-text-primary">
            $450.00
          </span>
          <div className="bg-[#faf3e3] px-3 py-1 rounded-full text-[12px] leading-[16px] font-body font-bold tracking-[0.04em] text-[#4c6227] flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">
              check_circle
            </span>{" "}
            In Stock
          </div>
        </div>
        <p className="text-[16px] leading-[24px] font-body text-text-secondary leading-relaxed">
          Handcrafted from full-grain Italian leather, this tote embodies the
          modern heritage aesthetic. Spacious enough for a 15-inch laptop, it
          transitions seamlessly from boardroom to boutique.
        </p>
      </div>

      <div className="bg-[#FFFDF8] p-8 rounded-card shadow-level-1 flex flex-col gap-6">
        <div>
          <span className="text-[14px] leading-[20px] tracking-[0.02em] font-heading font-semibold text-text-primary mb-3 block">
            Color:{" "}
            <span className="text-text-secondary font-normal">
              Chestnut Brown
            </span>
          </span>
          <div className="flex gap-3">
            <button className="w-10 h-10 rounded-full bg-[#5D4037] ring-2 ring-offset-2 ring-primary ring-offset-[#FFFDF8]"></button>
            <button className="w-10 h-10 rounded-full bg-[#212121] ring-2 ring-offset-2 ring-transparent hover:ring-outline-variant transition-all"></button>
            <button className="w-10 h-10 rounded-full bg-[#D7CCC8] ring-2 ring-offset-2 ring-transparent hover:ring-outline-variant transition-all"></button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button className="w-full bg-primary text-white py-4 rounded-[16px] text-[14px] leading-[20px] font-heading font-semibold tracking-[0.02em] hover:bg-[#56642a] transition-colors flex justify-center items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">
              shopping_cart
            </span>
            Add to Cart
          </button>
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-[#fedb99] text-text-primary py-3 rounded-[16px] text-[14px] leading-[20px] font-heading font-semibold tracking-[0.02em] hover:brightness-95 transition-all shadow-[0_0_15px_rgba(254,219,153,0.3)] flex justify-center items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">
                auto_awesome
              </span>
              AI Compare Prices
            </button>
            <button className="bg-transparent border border-outline-variant text-text-primary py-3 rounded-[16px] text-[14px] leading-[20px] font-heading font-semibold tracking-[0.02em] hover:bg-[#faf3e3] transition-colors flex justify-center items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">store</span>
              Visit Store
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 text-[16px] leading-[24px] font-body text-text-secondary px-4">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-outline-variant">
            local_shipping
          </span>
          <span>Free Concierge Delivery within 24hrs</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-outline-variant">
            assignment_return
          </span>
          <span>Complimentary Returns via Mall Courier</span>
        </div>
      </div>
    </div>
  );
}
