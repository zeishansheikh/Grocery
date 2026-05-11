import Image from "next/image";
import ShowcaseProductCard from "@/components/ui/ShowcaseProductCard";

export default function MallShowcaseContent() {
  const products = [
    {
      id: "structured-leather-tote",
      storeName: "Lumina Boutique",
      title: "Structured Leather Tote",
      price: "$850",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAgrScwwGU3-A_jfcxwqXLuinyH0rqzxeylv5z-MkAC5TVd8acOVE-SGrWX-RPlME1_P6rggdR4Y5gURjDXN3xJylQYMg_dLz-G8awGGshiB20jZ0uy0NM-I8WcfXz5e-6ORBAvoDrer8-cV1hcMNyxpBdnz_8VeP_YMkemhKgVdZX779alNfI8i9TtOt6ByPKg-v4CEa8OOZIvxyfORVj5x_EiQfo--hjEhQIEbg7rhZvler4JNGcS1WcM6wQBBDVt_k6ErweiNF4",
    },
    {
      id: "aura-headphones",
      storeName: "Sound & Vision",
      title: "Aura Noise-Cancelling Headphones",
      price: "$320",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBzymt0eAFQFiP-bUm-g8K_QKUAdtWV9V0sBx4wgD1gsmmUC_kT_N42Xw8fG8bpKkg4eP1G82WRmK8a8rjDR5mnJlzDgpMDsEx8rjSFwATwvJ3ntPf9aZk1WP3lE4BKwfbE0V3mxQMMUhBdJaeIHFMO5a0lxq6bsS20SEvlZ0YN07IWyJWMtp6pX2uSZ5oJ8TEgpYreXTLeF--a9SaJwwnuBrLym5ZjqNjp6QL0PFoUGq8MsDsdmkofzaCcY6G0Fp9c6cEVIWVSNTc",
    },
    {
      id: "artisan-ceramic-vase",
      storeName: "Habitat Decor",
      title: "Artisan Ceramic Vase Set",
      price: "$145",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCtZAQF9-50x6qyUaW0f1APamIG6kQhJMzQJLSNyaIz62go2Dz2A6Vs9jPtpbhBodMZxwv3F_IPZY09Mq2tNfGr8ZaguCimUd9C4XG6N5lWTr3bsT-vQEoFx1QdYdtrDW_gRmEVBBRP6MjLEg_0t60B9rMItSefbho7nYKjRmlw2cexyixaDyzI_rPmyuSZFfRF_hzu8e8OeltpM-aKbADcmBI60uGZUqC8aqa9GKoZGtMeROef7K9wgeeseV031RrOYDW6OQQyG6c",
    },
    {
      id: "heritage-minimalist-watch",
      storeName: "Chronos Timepieces",
      title: "Heritage Minimalist Watch",
      price: "$590",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCJtR8ei1Eem9EgqU55EePjZ5Qbq1fD5hki9m22PTb0IvQ4N0kQ1MFIO5nHxmwH_elF06ate-H8mmqUbQARGpbaFqGUTOV25hbKR8Zfex4F7gHV0TqM5mxRGxKCf8IU5xZfezQ55-bK-XiUrdbu8PQNDkif-_rgFi5oIgMa9V-DIpMZRJAJnSmay6QAHE88eUnX8Ti3n5gX5dpM24vIqPRXN9EgC3a8ihGVf4qmEQX91Un77mkSit1oUpgALP79pG04ZHqjJPeAe14",
    },
  ];


  return (
    <>
      <header className="relative w-full rounded-[24px] overflow-hidden mb-stack-lg shadow-level-1 bg-[#FFFDF8]">
        <div className="h-64 md:h-96 w-full relative">
          <Image
            alt="Mall Cover"
            fill
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQRB1iCboS54F5EdTU8HgWA78dKoBiFjYvuOUxmumnfoqBp50rQUXDPdTZGpYD4X_9LQkWx4hWBHaf2ibf8hXRSOV1diKWdmL_ZKj5kRMvZnGf8br82_NQQdEjp82mu4QpOrJwoWlhRHQduGg-omYZl5grsjoWfLr5rIRlNa2o1bigTgPLBUCEFyZSbXGUeZa5vLjlKjYXxb_I8IIFOHv2nP1i5EB7RShL9vDRAaZGJqjmkVhIjOO1b8II3ZP5ZwRh-jKdqg596gU"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>
        <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex items-end gap-6">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-xl bg-surface p-2 shadow-md border-4 border-surface relative">
              <Image
                alt="Mall Logo"
                fill
                className="w-full h-full object-contain"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0GBaKW2MmhrsEoqkCsy_dI5kn8bHos6vhQ7pLIAqyW0etx_MTgtm38gj3-8uvcyB4zG1OabI3eUZiZ-5B9wE4CDVWXSRydg-Zm3qRBr4MzLCGPb-q6rjzyeh-QCWtuY2DK-YOPnIt2n3SEgxLnKKZNNcQkmsvmdb-xAH5vPZgyTHsXqF46CapTPsRrpVLminly0GEVEgq6AVgup_rTJ7tcHw3WZkI2WuSaL49PGtHJMUBHSidd1uA-Ct4sJXpf8yb0Av3Jny1v5o"
              />
            </div>
            <div className="text-white">
              <h1 className="text-[32px] leading-[40px] md:text-[48px] md:leading-[56px] font-heading font-bold mb-2">
                The Grand Atrium
              </h1>
              <div className="flex items-center gap-4 text-[16px] leading-[24px] font-body">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[#ffdea0]">
                    star
                  </span>{" "}
                  4.9 (2k+ Reviews)
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined">location_on</span>{" "}
                  5th Avenue, Metro Center
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <button className="bg-[#e3c282] text-[#1F1F1F] px-6 py-3 rounded-xl text-[14px] leading-[20px] font-heading font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity shadow-sm">
              <span className="material-symbols-outlined">auto_awesome</span> AI
              Floor Guide
            </button>
            <button className="bg-primary text-white px-6 py-3 rounded-xl text-[14px] leading-[20px] font-heading font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity">
              <span className="material-symbols-outlined">directions</span>{" "}
              Directions
            </button>
          </div>
        </div>
      </header>

      <section className="flex flex-col md:flex-row gap-6 items-center justify-between mb-stack-lg bg-[#FFFDF8] p-4 rounded-[24px] shadow-level-1">
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
          <button className="px-6 py-2 rounded-full bg-[#6B7A3D] text-white text-[14px] leading-[20px] font-heading font-semibold whitespace-nowrap">
            All Stores
          </button>
          <button className="px-6 py-2 rounded-full bg-[#EDE6D6] text-text-secondary text-[14px] leading-[20px] font-heading font-semibold whitespace-nowrap hover:bg-[#e9e2d2] transition-colors">
            Apparel
          </button>
          <button className="px-6 py-2 rounded-full bg-[#EDE6D6] text-text-secondary text-[14px] leading-[20px] font-heading font-semibold whitespace-nowrap hover:bg-[#e9e2d2] transition-colors">
            Electronics
          </button>
          <button className="px-6 py-2 rounded-full bg-[#EDE6D6] text-text-secondary text-[14px] leading-[20px] font-heading font-semibold whitespace-nowrap hover:bg-[#e9e2d2] transition-colors">
            Dining
          </button>
          <button className="px-6 py-2 rounded-full bg-[#EDE6D6] text-text-secondary text-[14px] leading-[20px] font-heading font-semibold whitespace-nowrap hover:bg-[#e9e2d2] transition-colors">
            Beauty
          </button>
        </div>
        <div className="relative w-full md:w-96">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary">
            search
          </span>
          <input
            className="w-full bg-[#F7F3EB] border-none rounded-xl py-3 pl-12 pr-4 text-[16px] leading-[24px] font-body focus:ring-1 focus:ring-primary focus:outline-none placeholder-text-secondary"
            placeholder="Search within The Grand Atrium..."
            type="text"
          />
        </div>
      </section>

      <section className="mb-stack-lg">
        <h2 className="text-[32px] leading-[40px] font-heading font-semibold text-text-primary mb-stack-md">
          Curated Edits
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 relative rounded-[24px] overflow-hidden h-80 group shadow-level-1 cursor-pointer">
            <Image
              alt="Fashion Edit"
              fill
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCijezX3DLmb2fkuBcMRFthsda4zVMm1aDmYwYN-U2LWYtC4IUhUlQcl1rK2GZIvfLx8pu9kxElpzTi-9zW9gYxyG5elQ7_05O1uJ3ufawdbsylv5CPTExfKiGMtxVxGU7j9im6hbUKtozG77xXOqDYJbq8S35DHW34aaPPc9WEsPCBulHDNvFayeLflfOhjw21kwPs87m1pxf74somi2S94jHRpzldv94n30Bj8JpZY6UoSIpgVoMFYcHOTfVxVDwgfo18TRflXK8"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300"></div>
            <div className="absolute bottom-0 left-0 p-8">
              <span className="inline-block px-3 py-1 bg-surface-bright/90 backdrop-blur-sm rounded-full text-[12px] leading-[16px] font-body font-bold text-primary mb-3">
                Autumn Collection
              </span>
              <h3 className="text-[24px] leading-[32px] font-heading font-semibold text-white mb-2">
                Modern Wardrobe Essentials
              </h3>
              <p className="text-[16px] leading-[24px] font-body text-white/90">
                Explore timeless pieces from boutique designers.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="relative rounded-[24px] overflow-hidden h-36 group shadow-level-1 cursor-pointer">
              <Image
                alt="Beauty Edit"
                fill
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDm9cmBdAobnLI6fGUcqlFFpzaBMPUknpkPUKRJz7miNmCXH7-r8CZflSimVlanE6OLCPH5N-F_oD-0pEDmJ1JpVRLZG9OQXiLfUvJJtAMaw6YzdZqMVHVcLLBdGVEycjUGMQtmZ8AD8mMUF4KBXWV4NJlMAvALuFpULUSRtY0RnXZqLLu4Xt8h9uChHFzoNCKaHgADzW5n_vgyOj9V5NrnBroxK6RYlIB7W9mJQUJEc78ijUF0plg4puOKD5GptoopQqqZsay86qc"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300"></div>
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-[24px] leading-[32px] font-heading font-semibold text-white">
                  Wellness & Beauty
                </h3>
              </div>
            </div>
            <div className="relative rounded-[24px] overflow-hidden flex-grow group shadow-level-1 cursor-pointer">
              <Image
                alt="Dining Edit"
                fill
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRAK-VtlgubYXZjtc4pWc45oE_WICcDAfUaCooV2kJikWw_v3MNGfxsJHQ7L3Noc2aWvZSkRehtIBQMDZZ7WRp8m5nWwYB215optqyXErp9nVTwr2Xx5vdaY_eL5N_HYLLuT9zQOfbZpZSbX-JBx2E-9otz0EYOY_Ioe5UvaOkk-s5CxNhGw9eeec0vbk8mawgSa9FcbuIrph7BOoqlTzCQOS60fDLUrvcL-qBkgKlp7QtXonbpIRV9Cde4v-qxap44dahiulYDpE"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300"></div>
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-[24px] leading-[32px] font-heading font-semibold text-white">
                  Gastronomy
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-stack-lg">
        <div className="flex justify-between items-center mb-stack-md">
          <h2 className="text-[32px] leading-[40px] font-heading font-semibold text-text-primary">
            Trending in The Grand Atrium
          </h2>
          <button className="text-primary text-[14px] leading-[20px] font-heading font-semibold hover:underline flex items-center">
            View All <span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span>
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product, idx) => (
            <ShowcaseProductCard key={idx} {...product} />
          ))}
        </div>
      </section>

      <section className="bg-[#6b7a3d] text-[#f9ffdb] rounded-[24px] p-8 md:p-12 shadow-level-1 flex flex-col md:flex-row items-center justify-between gap-8 mb-stack-lg">
        <div className="md:w-1/2">
          <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-[12px] leading-[16px] font-body font-bold mb-4">
            Concierge Services
          </span>
          <h2 className="text-[32px] leading-[40px] font-heading font-bold mb-4 text-white">
            Plan Your Visit
          </h2>
          <p className="text-[16px] leading-[24px] font-body opacity-90 mb-6 max-w-md">
            Use our AI-powered directory to find specific stores, check wait
            times for premium dining, and book personal shopping appointments.
          </p>
          <button className="bg-[#FFFDF8] text-primary px-8 py-4 rounded-xl text-[14px] leading-[20px] font-heading font-bold hover:bg-surface-variant transition-colors flex items-center gap-2">
            Open Directory <span className="material-symbols-outlined">map</span>
          </button>
        </div>
        <div className="md:w-1/2 h-64 w-full rounded-xl overflow-hidden relative shadow-inner">
          <Image
            alt="Interactive Map"
            fill
            className="w-full h-full object-cover opacity-80"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBXPYFZd8ouLoJG2gzUJIrKJeLSmEUDY87LiZ_D74xHhjJVOk1QKwWhJ5fbcJOA7F8hlaM0pxVlw-ChzmM7-2LDnSetiO3ZlpVVnnst2tFiDBMyKHY58CpMAPpxK_301GiTDitwXiwak5W7FqvKl_PaJAecws1fuWw9bIQs_sOIysfUEnSnlltkH7fhM9osTLI_STmVHyiwAvVrcaVw5GY3tzN3Xk-BOwLqp9KNjcAv0RBgNPztd39DCAW0imFV-hAg0jsRk-3x4A"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#6b7a3d]/80 to-transparent"></div>
        </div>
      </section>
    </>
  );
}
