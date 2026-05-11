import Link from "next/link";
import Image from "next/image";

interface ProductCardProps {
  id?: string;
  category: string;
  title: string;
  store: string;
  price: string;
  image: string;
}

export default function ProductCard({
  id = "1",
  category,
  title,
  store,
  price,
  image,
}: ProductCardProps) {
  return (
    <Link
      href={`/products/${id}`}
      className="bg-[#FFFDF8] rounded-[24px] shadow-level-1 overflow-hidden flex flex-col group cursor-pointer border border-transparent hover:border-outline-variant hover:shadow-level-2 transition-all"
    >
      <div className="h-48 bg-[#EFE8D8] relative overflow-hidden">
        <Image
          alt={title}
          fill
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          src={image}
        />
        <div className="absolute top-4 right-4 bg-[#FFFDF8] rounded-full p-2 shadow-sm flex items-center justify-center">
          <span className="material-symbols-outlined text-text-secondary text-sm">
            favorite
          </span>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <span className="text-[12px] leading-[16px] font-body font-bold tracking-[0.04em] text-[#735b25] mb-2 uppercase">
          {category}
        </span>
        <h3 className="text-[16px] leading-[24px] font-body text-text-primary font-semibold mb-1 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-[12px] leading-[16px] font-body font-bold tracking-[0.04em] text-text-secondary mb-4">
          {store}
        </p>
        <div className="mt-auto flex justify-between items-center">
          <span className="text-[18px] leading-[28px] font-body text-primary font-semibold">
            {price}
          </span>
          <div className="w-10 h-10 rounded-full bg-[#F4EDDD] hover:bg-primary hover:text-white flex items-center justify-center transition-colors text-text-secondary">
            <span className="material-symbols-outlined text-sm">
              add_shopping_cart
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
