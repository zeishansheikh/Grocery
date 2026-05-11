import Image from "next/image";

export default function AISmartMatch() {
  const suggestions = [
    {
      mall: "The Grand Atrium",
      title: "Classic Leather Wallet",
      price: "$120.00",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuA5faRWd13UxdMKu30r0OGc7z6UcBgjp1HKZMwViD76h5xP2l_ilzO4-KJ-d-kJXj5SysNxGeN00XZTg7ao6X9YpIC0K2ub4TqixIuQFBRDEPGr7P_ij4G6MgFycvKSE7W0xIfZxN7DvbHl4ve00SO2AFcR9Bni5LlRthbSPBo86koFAFux3BUycxAqw24hBVF_uudIZ3KostbxJ5cuCGMbRg98FUROaZu044rJP6KVIQSFSwyHkOmY2rf-u85WVmn_XliL9fnAxsA",
    },
    {
      mall: "Avenue Mall",
      title: "Geometric Silk Scarf",
      price: "$85.00",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAEVVR40sOcSiWEY0PCsEM6gg1JgoChuBSuz1leeWfQcCgOYrTmucksMwBjnBzaIpWpZYAVdQBiC-JwIl0r2NTn-YAK_q0ZFT7RWoTWXjdWvJct2KmAL36cIWp8rdluD6WcJS1ftfTaDmyGLHMrtwe5zv0Akdjz92V2VMk4I1kl5Rjw_Vp7WPqiiDhsCLSaqIfbWqfBWHPbWNTAsXFcTaGZbZ7oVuJp7e5GUV4pJMzIIjVEuI9pjzUzdtnvvlCW2oBRpe0SGUVslVs",
    },
    {
      mall: "Novamart Essentials",
      title: "Premium Care Kit",
      price: "$45.00",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBje5nhjCbzFSp1A0P3J5wAKUid0DkgO6RXf2m8EYMLb031p7EDPFH6W5lVkbTpkVilzD_Qi8WNkfxC5Uoe4AX6gYaxcPqczJAeKjphyJ7KYnpwNTk6QrN-WhRCOfhHPG3rqulFDRsDFA_NrpVDqFdoP7LIk3uIMMN_OL4NLKTS87l9VVddR0Sl-eDfkVj0c3C70DxmxhCTA9uEfqLN76BUywKwGb0kemw6ppkXZSFtiSd9zZy-FEbV5RTbaZ40Y6ptOr-qaGx_2vo",
    },
  ];

  return (
    <section className="mt-stack-lg">
      <div className="flex items-center gap-2 mb-6">
        <span className="material-symbols-outlined text-[#735b25] text-[28px] fill">
          auto_awesome
        </span>
        <h2 className="text-[24px] leading-[32px] font-heading font-semibold text-text-primary">
          AI Smart Match
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {suggestions.map((suggestion, idx) => (
          <div
            key={idx}
            className="bg-[#FFFDF8] p-4 rounded-card shadow-level-1 flex flex-col gap-4 group cursor-pointer hover:shadow-level-2 transition-shadow"
          >
            <div className="aspect-square rounded-xl overflow-hidden bg-[#faf3e3] relative">
              <Image
                alt={suggestion.title}
                fill
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src={suggestion.image}
              />
            </div>
            <div>
              <span className="text-[12px] leading-[16px] font-body font-bold tracking-[0.04em] text-[#735b25]">
                {suggestion.mall}
              </span>
              <h3 className="text-[16px] leading-[24px] font-body font-semibold text-text-primary mt-1">
                {suggestion.title}
              </h3>
              <p className="text-[16px] leading-[24px] font-body text-text-secondary mt-1">
                {suggestion.price}
              </p>
            </div>
          </div>
        ))}
        <div className="bg-[#FFFDF8] p-4 rounded-card shadow-level-1 flex flex-col items-center justify-center gap-4 border border-dashed border-outline-variant hover:bg-[#faf3e3] transition-colors cursor-pointer">
          <div className="w-16 h-16 rounded-full bg-[#fedb99] flex items-center justify-center shadow-[0_0_15px_rgba(254,219,153,0.3)]">
            <span className="material-symbols-outlined text-[#785f29] text-[32px]">
              manage_search
            </span>
          </div>
          <span className="text-[16px] leading-[24px] font-body font-semibold text-text-primary text-center">
            Find Similar Items
            <br />
            Across All Malls
          </span>
        </div>
      </div>
    </section>
  );
}
