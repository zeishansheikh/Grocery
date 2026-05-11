import Image from "next/image";
import Link from "next/link";

interface ShowcaseProductCardProps {
  id: string;
  storeName: string;
  title: string;
  price: string;
  image: string;
}

export default function ShowcaseProductCard({
  id,
  storeName,
  title,
  price,
  image,
}: ShowcaseProductCardProps) {
  return (
    <div className="bg-[#FFFDF8] rounded-[24px] shadow-level-1 overflow-hidden group hover:shadow-level-2 transition-shadow duration-300">
      <div className="relative h-64 bg-[#F7F3EB]">
        <Image
          alt={title}
          fill
          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300 p-6"
          src={image}
        />
        <button className="absolute top-4 right-4 text-text-secondary hover:text-primary transition-colors z-10">
          <span className="material-symbols-outlined">favorite_border</span>
        </button>
      </div>
      <div className="p-6">
        <p className="text-[12px] leading-[16px] font-body font-bold text-[#735b25] mb-1 uppercase tracking-wider">
          {storeName}
        </p>
        <h3 className="text-[16px] leading-[24px] font-body text-text-primary font-semibold mb-2 line-clamp-1 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-[18px] leading-[28px] font-body text-primary font-semibold mb-4">
          {price}
        </p>
        <Link
          href={`/products/${id}`}
          className="w-full bg-transparent border border-outline-variant text-text-primary py-2 rounded-xl text-[14px] leading-[20px] font-heading font-semibold hover:bg-primary hover:text-white hover:border-primary transition-colors block text-center"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
