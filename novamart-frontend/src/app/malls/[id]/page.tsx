import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MallShowcaseContent from "@/components/malls/MallShowcaseContent";

export default function MallShowcasePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#fff9ed]">
      <Header />
      <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg">
        <MallShowcaseContent />
      </main>
      <Footer />
    </div>
  );
}
