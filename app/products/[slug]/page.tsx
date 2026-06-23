import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products } from "@/data/siteData";

interface PageParams {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default function ProductDetailPage({ params }: PageParams) {
  const product = products.find((item) => item.slug === params.slug);
  if (!product) {
    return (
      <div className="min-h-screen bg-white text-slate-950">
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8">
          <h1 className="text-3xl font-semibold">Product not found</h1>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_0.6fr] lg:items-start">
          <div className="space-y-6">
            <div className="rounded-[2.5rem] overflow-hidden border border-slate-200 bg-slate-100 shadow-lg">
              <img src={product.images[0]} alt={product.title} className="h-[480px] w-full object-cover" />
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {product.images.slice(1).map((image, index) => (
                <div key={index} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-100">
                  <img src={image} alt={`${product.title} ${index + 2}`} className="h-64 w-full object-cover" />
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-[2.5rem] border border-slate-200 bg-white p-10 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
              <p className="text-sm uppercase tracking-[0.3em] text-sky-600">{product.category}</p>
              <h1 className="mt-4 text-4xl font-semibold text-slate-950">{product.title}</h1>
              <p className="mt-4 text-3xl font-semibold text-slate-950">£{product.price}</p>
              <p className="mt-6 text-sm leading-7 text-slate-600">{product.description}</p>
              <div className="mt-8 grid gap-4">
                <a href="tel:+447448352971" className="inline-flex items-center justify-center rounded-full bg-sky-600 px-6 py-4 text-sm font-semibold text-white transition hover:bg-sky-500">Call to Order</a>
                <a href="https://wa.me/447448352971" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-4 text-sm font-semibold text-slate-950 transition hover:border-sky-300">WhatsApp Quote</a>
              </div>
            </div>
            <div className="rounded-[2.5rem] border border-slate-200 bg-sky-50 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
              <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Product details</p>
              <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-600">
                <li>• Premium upholstery fabrics</li>
                <li>• Custom dimensions available</li>
                <li>• Commercial and residential durability</li>
                <li>• Fast UK delivery and installation</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
