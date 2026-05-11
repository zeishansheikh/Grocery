import SearchHeader from "@/components/products/SearchHeader";
import SidebarFilters from "@/components/products/SidebarFilters";
import SearchProductCard from "@/components/products/SearchProductCard";
import Footer from "@/components/layout/Footer";

export default function SearchResultsPage() {
  const products = [
    {
      badge: {
        text: "Top Match",
        icon: "auto_awesome",
        type: "top-match" as const,
      },
      storeName: "Mega Plaza Supermarket",
      title: "Royal Stallion Premium Long Grain Parboiled Rice 1kg",
      price: "₦ 4,850",
      deliveryText: "Today, 2PM",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCEJVfTyCzBJI6HDa2R6bxAGHDhcJHbMkj8rHGDaotLYGO94GV5W7fmGTnsi7xIDnXOGtPpOy7ToyBadrL5J9i1EQDoQS-r_yAPoGi5kI45AUAjGDlCHZ2GJFWG_QDR_d_G6XZQFZwMiBHv2v5lyw2jlxgMZwfKQZyKou78Skr7-ziBjhIyBE4-njJEGUiPatMnXPa3XrxI8mMQm5QSaqsPfIrvxxBEQArdQg0uF--9-1YLwdSji6ph6wYUcQia1c4ll9gWRtadr2I",
      buttonVariant: "primary" as const,
    },
    {
      badge: {
        text: "Best Value",
        type: "best-value" as const,
      },
      storeName: "Ikeja City Mall - Shoprite",
      title: "Mama Gold Pure White Rice 1kg Pack",
      price: "₦ 4,200",
      deliveryText: "Today, 4PM",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC_GlUA31CrUfBXVY1lsWPAmziI_PHQp6XrVfAiBKBF8bWscvd4JH9ffAwn9HR0vW5fQP-2SPzL3WuuqoWYQtqiwMZoEMUr3dATOYc1-rageLvkQaPHH2lZg548h2cUDPi90cqXhp9VozLQQveanx4l25DrvDzOFXGdtNZnlaeM_sJRX6pPDqsPiqlaQ87PUGIDYjl6WHXQdBLfFo2wY-4ICwt4H93iaIb0PZTcvfDOo7shd7h_IBFf1lONS5BRtCxj1C2vGBuTT-0",
      buttonVariant: "secondary" as const,
    },
    {
      badge: {
        text: "",
        type: "none" as const,
      },
      storeName: "Palms Mall - Spar",
      title: "Caprice Premium Thai Rice - 900g",
      price: "₦ 4,950",
      deliveryText: "Tomorrow",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC2iyI7M_qRQuRbXOQ_9idAb1zulO254GxNoW8D3Xv0aKQg6CphQrii1v_UDFZ7hsF85wM0ws6ny9SsY1L4SerXG0vZ-ZdGSTbjtC0irrkPebkgdrSZ3Mr4LOtUYXhCTbIGE2YdLJlOFegSPc_ehBdDZBMd3QfvUqraPSui16SJgy6-Axr6_CM9n_rbq6TbNVL-ZPr6gO54ogIufQFZL_F4PxAqNTTlIs2aV5m3R1LwxC5Xr4qlPZ8Bgy0QdxNSvS4fPVdUMiM-0Uc",
      buttonVariant: "secondary" as const,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-beige">
      <SearchHeader />
      <div className="flex-1 w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg flex gap-gutter">
        <SidebarFilters />
        <main className="flex-1 min-w-0">
          <div className="mb-stack-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#FFFDF8] p-6 rounded-3xl shadow-level-1 border border-outline-variant/20">
            <div>
              <h1 className="text-[24px] leading-[32px] font-heading font-semibold text-text-primary mb-1">
                AI Results for{" "}
                <span className="text-primary italic">
                  "Best rice under 5000"
                </span>
              </h1>
              <p className="text-[16px] leading-[24px] font-body text-text-secondary flex items-center gap-1">
                <span className="material-symbols-outlined text-[18px]">
                  location_on
                </span>
                Searching across top malls in Lagos
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[14px] leading-[20px] font-body font-semibold tracking-[0.02em] text-text-secondary">
                Sort by:
              </span>
              <select className="bg-[#F7F3EB] outline-none border-transparent rounded-xl text-[16px] leading-[24px] font-body focus:border-primary focus:ring-1 focus:ring-primary py-2 pl-4 pr-8 cursor-pointer">
                <option>AI Recommendation</option>
                <option>Price: Low to High</option>
                <option>Fastest Delivery</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter">
            {products.map((product, idx) => (
              <SearchProductCard key={idx} {...product} />
            ))}
          </div>
          <div className="mt-stack-lg flex justify-center">
            <button className="px-8 py-3 bg-transparent text-text-primary border border-outline-variant rounded-[16px] font-heading font-semibold text-[14px] leading-[20px] tracking-[0.02em] hover:bg-[#e9e2d2] transition-colors flex items-center gap-2">
              Load More AI Results{" "}
              <span className="material-symbols-outlined text-[20px]">
                expand_more
              </span>
            </button>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}
