import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductGallery from "@/components/products/ProductGallery";
import ProductInfo from "@/components/products/ProductInfo";
import AISmartMatch from "@/components/products/AISmartMatch";
import Link from "next/link";

export default function ProductDetailPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#EDE6D6]">
      <Header />
      <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg flex flex-col gap-stack-lg">
        {/* Breadcrumb */}
        <nav className="flex text-[12px] font-body font-bold tracking-[0.04em] text-text-secondary gap-2 items-center">
          <Link className="hover:text-primary transition-colors" href="/">Home</Link>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <Link className="hover:text-primary transition-colors" href="/malls">Malls</Link>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <Link className="hover:text-primary transition-colors" href="/malls/grand-atrium">The Grand Atrium</Link>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <span className="text-primary font-bold">Heritage Leather Tote</span>
        </nav>

        {/* Product Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          <div className="lg:col-span-7"><ProductGallery /></div>
          <div className="lg:col-span-5"><ProductInfo /></div>
        </section>

        <AISmartMatch />
      </main>
      <Footer />
    </div>
  );
}
