import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/siteData";

const categories = Array.from(new Set(products.map((product) => product.category)));

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Products</p>
          <h1 className="text-4xl font-semibold text-slate-950 sm:text-5xl">Furniture collections designed for luxury and durability.</h1>
          <p className="max-w-3xl text-base leading-8 text-slate-600">Explore custom sofas, dining seating, tables and curated furnishings for restaurants and homes.</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link key={category} href={`#${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="rounded-3xl border border-slate-200 bg-slate-100 px-6 py-5 text-sm font-semibold text-slate-900 transition hover:border-sky-300">
              {category}
            </Link>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} title={product.title} description={product.description} price={product.price} image={product.images[0]} slug={product.slug} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
