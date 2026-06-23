import Link from "next/link";

interface ProductCardProps {
  title: string;
  description: string;
  price: number;
  image: string;
  slug: string;
}

export default function ProductCard({ title, description, price, image, slug }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.08)] transition hover:-translate-y-1">
      <div className="relative h-72 overflow-hidden bg-slate-100">
        <img src={image} alt={title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
      </div>
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
          <span className="rounded-full bg-sky-50 px-3 py-1 text-sm font-semibold text-sky-700">£{price}</span>
        </div>
        <p className="text-sm leading-7 text-slate-600">{description}</p>
        <Link href={`/products/${slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 transition hover:text-sky-700">
          View details
        </Link>
      </div>
    </article>
  );
}
