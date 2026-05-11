import Image from "next/image";

interface SearchProductCardProps {
  badge: {
    text: string;
    icon?: string;
    type: "top-match" | "best-value" | "none";
  };
  storeName: string;
  title: string;
  price: string;
  deliveryText: string;
  image: string;
  buttonVariant: "primary" | "secondary";
}

export default function SearchProductCard({
  badge,
  storeName,
  title,
  price,
  deliveryText,
  image,
  buttonVariant,
}: SearchProductCardProps) {
  return (
    <div className="bg-[#FFFDF8] rounded-[24px] shadow-level-1 overflow-hidden group hover:shadow-level-2 transition-shadow duration-300 flex flex-col h-full border border-transparent hover:border-primary/20">
      <div className="relative aspect-square w-full bg-[#F7F3EB] overflow-hidden flex items-center justify-center">
        {badge.type !== "none" && (
          <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
            {badge.type === "top-match" ? (
              <span className="bg-[#f2dfbe] text-[#5a430f] text-[12px] leading-[16px] font-body font-bold tracking-[0.04em] px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                {badge.icon && (
                  <span className="material-symbols-outlined text-[14px]">
                    {badge.icon}
                  </span>
                )}
                {badge.text}
              </span>
            ) : (
              <span className="bg-[#F7F3EB] border border-outline-variant/30 text-text-secondary text-[12px] leading-[16px] font-body font-bold tracking-[0.04em] px-3 py-1 rounded-full shadow-sm">
                {badge.text}
              </span>
            )}
          </div>
        )}
        <button className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-text-secondary hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-[20px]">
            favorite
          </span>
        </button>
        <Image
          alt={title}
          fill
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          src={image}
        />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2 text-[12px] leading-[16px] font-body font-bold tracking-[0.04em] text-[#735b25]">
          <span className="material-symbols-outlined text-[16px]">
            storefront
          </span>
          {storeName}
        </div>
        <h3 className="text-[18px] leading-[28px] font-body font-semibold text-text-primary mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <div className="mt-auto pt-4 space-y-4">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-[24px] leading-[32px] font-heading font-bold text-text-primary">
                {price}
              </span>
            </div>
            <div className="text-right text-[12px] leading-[16px] font-body font-bold tracking-[0.04em] text-text-secondary flex items-center gap-1 justify-end">
              <span className="material-symbols-outlined text-[14px]">
                local_shipping
              </span>{" "}
              {deliveryText}
            </div>
          </div>
          {buttonVariant === "primary" ? (
            <button className="w-full py-3 bg-primary text-white rounded-[16px] font-heading font-semibold text-[14px] leading-[20px] tracking-[0.02em] hover:bg-[#6b7a3d] transition-colors flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-[20px]">
                add_shopping_cart
              </span>{" "}
              Add to Cart
            </button>
          ) : (
            <button className="w-full py-3 bg-[#F7F3EB] text-primary border border-primary/20 rounded-[16px] font-heading font-semibold text-[14px] leading-[20px] tracking-[0.02em] hover:bg-primary hover:text-white transition-colors flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-[20px]">
                add_shopping_cart
              </span>{" "}
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
