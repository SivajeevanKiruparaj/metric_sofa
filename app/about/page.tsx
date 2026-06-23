import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const workshops = [
  { title: "Design Studio", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80" },
  { title: "Fabric Selection", image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80" },
  { title: "Made in UK", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80" },
];

const team = [
  { name: "Oliver Reed", role: "Founder & Creative Director" },
  { name: "Hannah Shaw", role: "Lead Upholsterer" },
  { name: "Amelia Green", role: "Head of Commercial Sales" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-600">About Metric Sofas</p>
            <h1 className="mt-4 text-4xl font-semibold text-slate-950 sm:text-5xl">Luxury furniture with craftsmanship, comfort and UK design expertise.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">Metric Sofas brings together premium materials and expert upholstery to create elegant furniture for restaurants, homes and commercial interiors. Our UK-based team designs custom seating, bespoke sofas and fitted solutions with careful attention to quality and comfort.</p>
          </div>
          <div className="rounded-[2.5rem] overflow-hidden border border-slate-200 bg-slate-100 shadow-lg">
            <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80" alt="Workshop" className="h-full w-full object-cover" />
          </div>
        </div>

        <section className="mt-20 grid gap-10 lg:grid-cols-3">
          <div className="rounded-[2.5rem] border border-slate-200 bg-sky-50 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
            <h2 className="text-2xl font-semibold text-slate-950">Our story</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">Founded to bring premium upholstery and custom furniture to UK hospitality and residential projects, we blend traditional making with modern luxury design.</p>
          </div>
          <div className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
            <h2 className="text-2xl font-semibold text-slate-950">Mission</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">To deliver premium, made-to-order furniture with exceptional comfort, quality materials and long-lasting performance.</p>
          </div>
          <div className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
            <h2 className="text-2xl font-semibold text-slate-950">Vision</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">To be the UK’s leading luxury furniture partner for bespoke hospitality and interior designers seeking distinctive seating solutions.</p>
          </div>
        </section>

        <section className="mt-20">
          <h2 className="text-3xl font-semibold text-slate-950">Workshop photos</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {workshops.map((item) => (
              <div key={item.title} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-100 shadow-lg">
                <img src={item.image} alt={item.title} className="h-72 w-full object-cover" />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-slate-950">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <div className="flex items-center justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Our team</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950">Experienced furniture makers and client specialists</h2>
            </div>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <div key={member.name} className="rounded-[2rem] border border-slate-200 bg-white p-8 text-center shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
                <div className="mx-auto mb-6 h-24 w-24 rounded-full bg-slate-100"></div>
                <h3 className="text-xl font-semibold text-slate-950">{member.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{member.role}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
