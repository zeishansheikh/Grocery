import Link from "next/link";

export default function DiscoveryWidget() {
  const hubs = [
    {
      name: "Metro Center",
      distance: "2.4 miles away",
      tag: "Premium",
      icon: "storefront",
      href: "/malls/grand-atrium",
    },
    {
      name: "The Galleria",
      distance: "5.1 miles away",
      tag: "Luxury",
      icon: "shopping_bag",
      href: "/malls/grand-atrium",
    },
    {
      name: "Riverside Outlet",
      distance: "12 miles away",
      tag: "Deals",
      icon: "local_mall",
      href: "/malls/grand-atrium",
    },
  ];

  return (
    <div className="bg-[#FFFDF8] rounded-[24px] shadow-level-1 p-6 flex flex-col gap-6 h-full">
      <h2 className="text-[24px] leading-[32px] font-heading font-semibold text-text-primary">
        Discover Hubs
      </h2>
      <div className="space-y-4 flex-grow">
        {hubs.map((hub, idx) => (
          <Link
            key={idx}
            href={hub.href}
            className="flex items-center gap-4 p-4 rounded-xl hover:bg-[#F7F3EB] transition-colors border border-transparent hover:border-outline-variant"
          >
            <div className="w-16 h-16 rounded-lg bg-[#F4EDDD] flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-3xl">
                {hub.icon}
              </span>
            </div>
            <div>
              <h3 className="text-[14px] leading-[20px] font-heading font-semibold tracking-[0.02em] text-text-primary">
                {hub.name}
              </h3>
              <p className="text-[12px] leading-[16px] font-body font-bold tracking-[0.04em] text-text-secondary">
                {hub.distance} • {hub.tag}
              </p>
            </div>
          </Link>
        ))}
      </div>
      <Link
        href="/malls"
        className="w-full py-3 border border-outline-variant text-text-secondary rounded-xl text-[14px] leading-[20px] font-heading font-semibold tracking-[0.02em] hover:bg-[#F7F3EB] transition-colors mt-auto text-center block"
      >
        View All Malls
      </Link>
    </div>
  );
}
