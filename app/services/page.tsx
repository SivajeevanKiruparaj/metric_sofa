import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/siteData";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Our services</p>
          <h1 className="text-4xl font-semibold text-slate-950 sm:text-5xl">Bespoke solutions for hospitality, homes and contract interiors.</h1>
          <p className="max-w-3xl text-base leading-8 text-slate-600">From restaurant seating to curtains and wall panels, Metric Sofas offers a complete furniture service with bespoke materials and professional installation.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} title={service.title} description={service.description} icon={service.icon} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
