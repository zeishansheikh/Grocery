import Image from "next/image";

export default function ProductGallery() {
  return (
    <div className="flex flex-col gap-4">
      <div className="bg-[#FFFDF8] rounded-card shadow-level-1 overflow-hidden relative aspect-[4/3] group cursor-zoom-in">
        <Image
          alt="Heritage Leather Tote"
          fill
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGNp7WX2QllrpfGWjZCCnQb-ufTg8Nw6EYlnBdawKyIYs_dFol_lnmfpNsVJ9pI7goFVODsrJ87u6Gy8U18A_K7pc-Oj9NujN9z6FOc__niCoVG_IpU2pHPPi-NZ8AATXAJqzHNb3bFluEf68qCZjCNKI-KEzstrnQjxfJtifi3JzFz1SR1WnbAiq1GJxzt3FSQM98vNN0rzq7OxyJ_YxppRqWBGw3yKlvEUuBhSpJFqigHbiOAhfNUeU_n_MAmPwAaRisKUTp-Q4"
        />
        <div className="absolute top-6 left-6 bg-[#fedb99] text-[#785f29] px-4 py-2 rounded-full text-[12px] leading-[16px] font-body font-bold tracking-[0.04em] flex items-center gap-1 shadow-ai-glow">
          <span className="material-symbols-outlined text-[14px]">
            auto_awesome
          </span>
          AI Recommended
        </div>
      </div>
      <div className="grid grid-cols-4 gap-4">
        <button className="bg-[#FFFDF8] rounded-xl shadow-sm border-2 border-primary overflow-hidden aspect-square relative">
          <Image
            alt="Thumb 1"
            fill
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_4F8NyDgTuVtyPGl8KOEWV77vwaHwa9OvfUMd4q3QWZqx4dUACKUHK_VT2f9ffcwORq_8HHuz5viwxcX4p6cT9bJYPZwfU3js2LhEJa-NEcU1turJtkaoSJ3Fj8Y-4i8Xou9df0tb-5915roV2ulYv9orhyPTP8a9TxZIIuQXGEkRbA3Rbv0oQh_QD9XNEmWaFmN6Z1RrfpKMhLd05Lnie1p9XadAyMM-M5VJj873Jf6BsWkFZTkj0WgjC5743Bjt_19VYmYv0HQ"
          />
        </button>
        <button className="bg-[#FFFDF8] rounded-xl shadow-sm border-2 border-transparent hover:border-outline-variant overflow-hidden aspect-square transition-all relative">
          <Image
            alt="Thumb 2"
            fill
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC46C9FriV_vGBI9S_FDzf1unqflsa02kICYNy_Xn3fqjSpmNMKwYhmPFXyycONEulmbhDOgkb2T0hDNf_nbahItxbt24QVBQv1A9aWw7IQNrAeW3BUnmBcWjCmd4Hh1-NxmJlt-Mzqnui1ZWfSHm8ctqbMDv_HW9gA3CV_7rWFP2H8gSwuaBxLYA2ZHRdSVOT_5thFsTM2hjIqZiaQzCcHPYkFzR5x983DrnckPUZBllCXXdsJwrQdrCcMJDa0G1ACPRSrGhG53QI"
          />
        </button>
        <button className="bg-[#FFFDF8] rounded-xl shadow-sm border-2 border-transparent hover:border-outline-variant overflow-hidden aspect-square transition-all relative">
          <Image
            alt="Thumb 3"
            fill
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQsfuTliaUGFm9ei1M-XAwkFr7q44un6HRUeWls1eKnXhmFfYKxwZnKTw00C9xPgpPxPRYS1e_TC7y8TDgC70bk9lzO8bEBufTds4s_-n3m6Al7amUoqn9KVyJQDxw52NYTjVxQ1EXj8GhUSLtHzScDpoHBsFfSYJkadW1WM7WK4Z8gP7j3gn6wx0uAIm4nU25dh9g7dghqjXueUZ4yawGKBVPy2X2_odzPXwuhPcWYxQHguMsRIXNV_29BtX_zptID2J_g6v49pA"
          />
        </button>
        <button className="bg-[#FFFDF8] rounded-xl shadow-sm border-2 border-transparent hover:border-outline-variant overflow-hidden aspect-square transition-all flex items-center justify-center bg-surface-container-low">
          <span className="material-symbols-outlined text-outline text-[32px]">
            play_circle
          </span>
        </button>
      </div>
    </div>
  );
}
