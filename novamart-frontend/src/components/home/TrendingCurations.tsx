import ProductCard from "@/components/ui/ProductCard";
import Link from "next/link";

export default function TrendingCurations() {
  const products = [
    {
      id: "1",
      category: "Accessories",
      title: "Olive Leather Tote",
      store: "From The Galleria",
      price: "$345",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuA-4-RbA8qUwoOZhOdqYLBhjRhE0mebU-tzHXypGt_O6qTA3oojBdAdVGvLSlWOBWh0P45CsjYqLCxR1kqjnfiYB6WH6LCyVmMgO-JcxZMiJm9WB3sb8g5RU43Xszu9Kimp8F-U01n4A1n96MlcgnGz5TeMqhzpL5ZKN_q_WyksyVk4Z93MiFk95lII4uLjtmYGxwwZAmpBc3pbadT03KjD7_UMfwnWQHIyDJQImzkvhj6-k1V4jTiHXHIVyPyf0-g-wkNrXX0KrDU",
    },
    {
      id: "2",
      category: "Beauty",
      title: "Botanical Serum Set",
      store: "From Metro Center",
      price: "$120",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAZHwWv0pTkbvOOO-fXQeQLYcyCuuNaj8x8vYa2nc9UGNbjlMzYzA83Xje5sqx-Vm28gf2xIDsq7tfHpL4VvAGGpfRr-7F_FXcRNwwhzAjSvwW-7r5d-MQ22s_wpx23_IC8LG3U157ds4qe7Kw0gftRmgCCR5u59ibTQAzsBFRgWLF0JNXhr4f_wKhccKi0m6jq3YbI_o7JXqaNIMmZRk3UFXzyyquvy5s6W2QOa-6eqctp8o0b5t4XnhgSzUYy7jAV6-Bpteveq6Y",
    },
  ];

  return (
    <>
      <div className="flex justify-between items-end">
        <h2 className="text-[24px] leading-[32px] font-heading font-semibold text-text-primary">
          Trending Curations
        </h2>
        <Link
          className="text-[14px] leading-[20px] font-heading font-semibold tracking-[0.02em] text-primary hover:underline"
          href="/products"
        >
          See all
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter h-full">
        {products.map((product, idx) => (
          <ProductCard key={idx} {...product} />
        ))}
      </div>
    </>
  );
}
