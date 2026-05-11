export default function SidebarFilters() {
  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <div className="sticky top-32 space-y-stack-md bg-[#FFFDF8] rounded-3xl p-6 shadow-level-1">
        <div className="flex items-center gap-2 mb-2">
          <span className="material-symbols-outlined text-[#735b25]">tune</span>
          <h3 className="text-[18px] leading-[28px] font-body font-semibold text-text-primary">
            AI Smart Filters
          </h3>
        </div>
        <hr className="border-outline-variant opacity-50" />
        <div className="space-y-3">
          <h4 className="text-[14px] leading-[20px] font-body font-semibold tracking-[0.02em] text-text-secondary">
            Available In
          </h4>
          <div className="space-y-2">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                defaultChecked
                className="form-checkbox text-primary rounded border-outline-variant focus:ring-primary h-5 w-5 bg-[#F7F3EB]"
                type="checkbox"
              />
              <span className="text-[16px] leading-[24px] font-body text-text-primary">
                Mega Plaza (12)
              </span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                defaultChecked
                className="form-checkbox text-primary rounded border-outline-variant focus:ring-primary h-5 w-5 bg-[#F7F3EB]"
                type="checkbox"
              />
              <span className="text-[16px] leading-[24px] font-body text-text-primary">
                Ikeja City Mall (8)
              </span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                className="form-checkbox text-primary rounded border-outline-variant focus:ring-primary h-5 w-5 bg-[#F7F3EB]"
                type="checkbox"
              />
              <span className="text-[16px] leading-[24px] font-body text-text-primary">
                Palms Mall (4)
              </span>
            </label>
          </div>
        </div>
        <hr className="border-outline-variant opacity-50" />
        <div className="space-y-3">
          <h4 className="text-[14px] leading-[20px] font-body font-semibold tracking-[0.02em] text-text-secondary">
            Price Range (₦)
          </h4>
          <div className="flex items-center gap-2">
            <input
              className="w-full bg-[#F7F3EB] outline-none border-transparent rounded-xl text-[16px] leading-[24px] font-body focus:border-primary focus:ring-1 focus:ring-primary p-3"
              placeholder="Min"
              type="number"
            />
            <span className="text-text-secondary">-</span>
            <input
              className="w-full bg-[#F7F3EB] outline-none border-transparent rounded-xl text-[16px] leading-[24px] font-body focus:border-primary focus:ring-1 focus:ring-primary p-3"
              placeholder="5000"
              type="number"
              defaultValue="5000"
            />
          </div>
        </div>
        <hr className="border-outline-variant opacity-50" />
        <div className="space-y-3">
          <h4 className="text-[14px] leading-[20px] font-body font-semibold tracking-[0.02em] text-text-secondary">
            Category
          </h4>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-primary text-white rounded-full text-[12px] leading-[16px] font-body font-bold tracking-[0.04em] cursor-pointer">
              Grains & Rice
            </span>
            <span className="px-3 py-1 bg-[#EDE6D6] text-text-secondary rounded-full text-[12px] leading-[16px] font-body font-bold tracking-[0.04em] hover:bg-[#e9e2d2] cursor-pointer transition-colors">
              Groceries
            </span>
            <span className="px-3 py-1 bg-[#EDE6D6] text-text-secondary rounded-full text-[12px] leading-[16px] font-body font-bold tracking-[0.04em] hover:bg-[#e9e2d2] cursor-pointer transition-colors">
              Pantry
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
