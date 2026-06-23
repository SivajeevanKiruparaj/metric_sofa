import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { galleryItems } from "@/data/siteData";

export default function GalleryPage() {
  const categories = Array.from(new Set(galleryItems.map((item) => item.category)));

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Gallery</p>
          <h1 className="text-4xl font-semibold text-slate-950 sm:text-5xl">Projects, before & after and luxury interiors.</h1>
          <p className="max-w-3xl text-base leading-8 text-slate-600">Explore completed restaurant, home and commercial furniture installations with premium finishes and styling.</p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          {categories.map((category) => (
            <span key={category} className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">{category}</span>
          ))}
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {galleryItems.map((item) => (
            <div key={item.title} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-100 shadow-lg">
              <img src={item.imageUrl} alt={item.title} className="h-80 w-full object-cover transition duration-700 hover:scale-105" />
              <div className="p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-sky-600">{item.category}</p>
                <h2 className="mt-3 text-xl font-semibold text-slate-950">{item.title}</h2>
                {item.beforeAfter ? <p className="mt-3 text-sm text-slate-600">Before and after transformation.</p> : null}
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
