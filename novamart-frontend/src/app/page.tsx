import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import DiscoveryWidget from "@/components/home/DiscoveryWidget";
import TrendingCurations from "@/components/home/TrendingCurations";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg space-y-stack-lg flex-grow">
        <Hero />
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          <div className="lg:col-span-4">
            <DiscoveryWidget />
          </div>
          <div className="lg:col-span-8 flex flex-col gap-6">
            <TrendingCurations />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
