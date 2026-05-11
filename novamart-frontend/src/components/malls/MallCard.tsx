import Image from "next/image";
import Link from "next/link";

interface MallCardProps {
  id?: string;
  name: string;
  shortName: string;
  location: string;
  stores: number;
  type: string;
  image: string;
  badgeText: string;
  badgeIcon: string;
  badgeColorClass: string;
}

export default function MallCard({
  id = "grand-atrium",
  name,
  shortName,
  location,
  stores,
  type,
  image,
  badgeText,
  badgeIcon,
  badgeColorClass,
}: MallCardProps) {
  return (
    <article className="bg-surface-container-lowest rounded-xl shadow-md overflow-hidden flex flex-col group hover:shadow-lg transition-shadow duration-300 border border-outline-variant">
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          alt="Mall Cover"
          fill
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          src={image}
        />
        {/* Inventory Badge */}
        <div className="absolute top-4 left-4 bg-surface-container-lowest/95 backdrop-blur text-primary px-3 py-1 rounded-full flex items-center gap-1 shadow-sm border border-outline-variant">
          <span className={`material-symbols-outlined text-[16px] fill ${badgeColorClass}`}>
            {badgeIcon}
          </span>
          <span className="text-[12px] leading-[16px] font-body font-bold tracking-[0.04em] text-text-primary">
            {badgeText}
          </span>
        </div>
        {/* Heart Action */}
        <button className="absolute top-4 right-4 p-2 bg-surface-container-lowest/90 backdrop-blur rounded-full text-text-secondary hover:text-primary transition-colors shadow-sm">
          <span className="material-symbols-outlined text-[20px]">
            favorite_border
          </span>
        </button>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-2">
          <h2 className="text-[24px] leading-[32px] font-heading font-semibold text-text-primary line-clamp-1">
            {name}
          </h2>
          <div className="w-10 h-10 bg-surface-container rounded-lg flex items-center justify-center shrink-0 border border-outline-variant">
            <span className="text-[12px] leading-[16px] font-body font-bold tracking-[0.04em] text-primary">
              {shortName}
            </span>
          </div>
        </div>
        <p className="text-[16px] leading-[24px] font-body text-text-secondary mb-4 flex items-center gap-1">
          <span className="material-symbols-outlined text-[16px]">location_on</span>
          {location}
        </p>
        <div className="flex gap-4 mb-stack-md mt-auto">
          <div className="flex flex-col">
            <span className="text-[12px] leading-[16px] font-body font-bold tracking-[0.04em] text-text-secondary uppercase">
              Stores
            </span>
            <span className="text-[16px] leading-[24px] font-body text-text-primary font-semibold">
              {stores}
            </span>
          </div>
          <div className="flex flex-col border-l border-outline-variant pl-4">
            <span className="text-[12px] leading-[16px] font-body font-bold tracking-[0.04em] text-text-secondary uppercase">
              Type
            </span>
            <span className="text-[16px] leading-[24px] font-body text-text-primary font-semibold">
              {type}
            </span>
          </div>
        </div>
        <Link
          href={`/malls/${id}`}
          className="w-full bg-surface-container hover:bg-primary hover:text-white text-text-primary py-3 rounded-lg text-[14px] leading-[20px] font-heading font-semibold tracking-[0.02em] transition-colors border border-outline-variant hover:border-transparent flex items-center justify-center gap-2"
        >
          Enter Mall
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </Link>
      </div>
    </article>
  );
}
