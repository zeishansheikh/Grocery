import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#E9E2D2] mt-stack-lg">
      <div className="w-full py-16 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-4 gap-gutter">
        <div className="flex flex-col gap-4">
          <Link href="/" className="text-[24px] leading-[32px] font-semibold font-heading text-primary">
            Novamart
          </Link>
          <p className="text-[16px] leading-[24px] font-body text-text-secondary">
            © 2024 Novamart Ecosystem.
            <br />A Modern Heritage Experience.
          </p>
          <div className="flex gap-4 text-text-secondary mt-2">
            <span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">language</span>
            <span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">support_agent</span>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h4 className="text-[14px] leading-[20px] font-heading font-semibold tracking-[0.02em] text-text-primary mb-1">Explore</h4>
          <Link className="text-text-secondary text-[16px] leading-[24px] font-body hover:text-primary underline transition-all" href="/">Home</Link>
          <Link className="text-text-secondary text-[16px] leading-[24px] font-body hover:text-primary underline transition-all" href="/malls">All Malls</Link>
          <Link className="text-text-secondary text-[16px] leading-[24px] font-body hover:text-primary underline transition-all" href="/products">Search Products</Link>
          <Link className="text-text-secondary text-[16px] leading-[24px] font-body hover:text-primary underline transition-all" href="/malls/grand-atrium">Mall Showcase</Link>
        </div>
        <div className="flex flex-col gap-3">
          <h4 className="text-[14px] leading-[20px] font-heading font-semibold tracking-[0.02em] text-text-primary mb-1">Company</h4>
          <Link className="text-text-secondary text-[16px] leading-[24px] font-body hover:text-primary underline transition-all" href="/malls">About Novamart</Link>
          <Link className="text-text-secondary text-[16px] leading-[24px] font-body hover:text-primary underline transition-all" href="/malls">Mall Partnerships</Link>
          <Link className="text-text-secondary text-[16px] leading-[24px] font-body hover:text-primary underline transition-all" href="/malls">Sustainability</Link>
        </div>
        <div className="flex flex-col gap-3">
          <h4 className="text-[14px] leading-[20px] font-heading font-semibold tracking-[0.02em] text-text-primary mb-1">Support</h4>
          <Link className="text-text-secondary text-[16px] leading-[24px] font-body hover:text-primary underline transition-all" href="/malls">Privacy Policy</Link>
          <Link className="text-text-secondary text-[16px] leading-[24px] font-body hover:text-primary underline transition-all" href="/malls">Concierge Services</Link>
          <Link className="text-text-secondary text-[16px] leading-[24px] font-body hover:text-primary underline transition-all" href="/products">AI Search Help</Link>
        </div>
      </div>
    </footer>
  );
}
