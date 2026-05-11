import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MallCard from "@/components/malls/MallCard";

export default function Malls() {
  const malls = [
    {
      id: "grand-atrium",
      name: "Grand Heritage Plaza",
      shortName: "GHP",
      location: "Downtown District, City Center",
      stores: 245,
      type: "Luxury Retail",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCia9g-GWiDuDvpBaAlMMAgbSx5xy506Oo_j1eUkDG_8iRyGGBh42i2hlSQrlRFnYv4Lv1gSDzPco2vXJ4dkP4A1UuocXlcRzKY_RhJlP2DbXyd5mlFxSwXi6x9dElv9jOe6f1FbVqoWGwAcqaor7ftdf1tNRJQMID92MyFWFwkczFCDcBaBxwnaHnO068TttzpByLnqMOWScX_BTHojNpjWVH5CsC2y2F3tYIUCWdGe7aN_00gprGWUaGHhXASOqjYtBN2fOlYFK8",
      badgeText: "High Activity",
      badgeIcon: "storefront",
      badgeColorClass: "text-primary",
    },
    {
      id: "olive-arcade",
      name: "The Olive Arcade",
      shortName: "OA",
      location: "West End Arts District",
      stores: 84,
      type: "Boutique",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAn3UYHNjRyWp0U5GwESdo_eT2r-Hvz9mmud-xQxlbth979PE7xkelNlkdcWErGLWH51mvNEWZTjwOByVf1HlAAbWDxvNf39JsdGKfk2WO8gWJ_VRAUbGgHyyH3jMJGoCFRiC14iAcIAND60KSC-Cu5gjilfVB5AQq-Rb2cn2ReFRHWon0XebFbKJc_KDWNsc8_6Fz7QbIU9WQYQ7ekTHXqsH8R77zJy3-bpxcHEse8fLv_r_XDapgyT3uxO_igqIqf7HXbbqHwCIM",
      badgeText: "Standard Traffic",
      badgeIcon: "check_circle",
      badgeColorClass: "text-[#4c6227]",
    },
    {
      id: "novamart-central",
      name: "Novamart Central",
      shortName: "NMC",
      location: "Financial District",
      stores: 312,
      type: "Supermarket & Retail",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuATSQ-OW01LB50-dCXFbuxLe9x4eu5IBwUEsmkP4hGHMa05T9QvyKYgaodDpHgmd5T7kxhCSk5kDijydWMoyDR50nJ2DCr8vDPcJkib6pGqBSj0RYf_PMWQZJSxQPLwqDi8BQzTsVxG-wM-tcbq2q9lKEJBv095LpRihsueW4lfeg_s0_hUrD2Ip4-bUwrM0fnpAf4VcJuZmK5bgukt0p1Dpu2x4m3xQTSMAdivFGn6oIlXGoclCYlOxMMzhVi61vNZ1UHm6C8zHB8",
      badgeText: "Trending Now",
      badgeIcon: "local_fire_department",
      badgeColorClass: "text-primary",
    },
  ];


  return (
    <div className="min-h-screen flex flex-col bg-beige">
      <Header />
      <main className="flex-1 w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-stack-lg">
        {/* Page Header */}
        <section className="mb-stack-lg text-center md:text-left">
          <h1 className="text-[32px] leading-[40px] md:text-[48px] md:leading-[56px] font-heading font-bold tracking-tight text-text-primary mb-stack-sm">
            Explore Destinations
          </h1>
          <p className="text-[18px] leading-[28px] font-body text-text-secondary max-w-2xl">
            Discover our curated selection of premium partnered malls. From
            expansive retail hubs to exclusive luxury boutiques, find exactly
            what you're looking for.
          </p>
        </section>
        {/* Filters Section */}
        <section className="mb-stack-lg bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col md:flex-row gap-gutter items-start md:items-center justify-between border border-outline-variant">
          <div className="flex flex-wrap items-center gap-base w-full md:w-auto">
            <span className="text-[14px] leading-[20px] font-heading font-semibold text-text-secondary flex items-center gap-1 mr-2">
              <span className="material-symbols-outlined text-[18px]">
                filter_list
              </span>
              Filters:
            </span>
            <button className="flex items-center gap-2 bg-surface-container px-4 py-2 rounded-full text-[14px] leading-[20px] font-heading font-semibold text-text-primary hover:bg-surface-container-highest transition-colors border border-outline-variant">
              <span>All Cities</span>
              <span className="material-symbols-outlined text-[16px]">
                expand_more
              </span>
            </button>
            <button className="flex items-center gap-2 bg-surface-container px-4 py-2 rounded-full text-[14px] leading-[20px] font-heading font-semibold text-text-primary hover:bg-surface-container-highest transition-colors border border-outline-variant">
              <span className="material-symbols-outlined text-[16px]">
                trending_up
              </span>
              <span>Most Popular</span>
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-base w-full md:w-auto">
            <button className="px-4 py-2 rounded-full text-[14px] leading-[20px] font-heading font-semibold bg-primary text-white shadow-sm transition-all hover:bg-primary-deep">
              All Types
            </button>
            <button className="px-4 py-2 rounded-full text-[14px] leading-[20px] font-heading font-semibold bg-surface-container text-text-secondary hover:bg-surface-container-highest transition-colors border border-transparent">
              Luxury
            </button>
            <button className="px-4 py-2 rounded-full text-[14px] leading-[20px] font-heading font-semibold bg-surface-container text-text-secondary hover:bg-surface-container-highest transition-colors border border-transparent">
              Supermarket
            </button>
            <button className="px-4 py-2 rounded-full text-[14px] leading-[20px] font-heading font-semibold bg-surface-container text-text-secondary hover:bg-surface-container-highest transition-colors border border-transparent">
              Retail
            </button>
          </div>
        </section>
        {/* Mall Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {malls.map((mall, idx) => (
            <MallCard key={idx} {...mall} />
          ))}
        </section>
        {/* Load More */}
        <div className="mt-stack-lg flex justify-center">
          <button className="px-8 py-3 rounded-full border border-primary text-primary text-[14px] leading-[20px] font-heading font-semibold hover:bg-primary hover:text-white transition-colors">
            Load More Malls
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
