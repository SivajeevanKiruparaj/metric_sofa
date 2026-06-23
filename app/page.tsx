import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import ProductCard from "@/components/ProductCard";
import TestimonialCard from "@/components/TestimonialCard";
import { faqs, products, services, testimonials } from "@/data/siteData";

const featuredServices = services.slice(0, 6);
const featuredProducts = products.filter((product) => product.featured).slice(0, 4);

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex rounded-full bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700">Premium furniture for hospitality and home</div>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">Metric Sofas: Comfort, Quality, Custom Made — luxury furniture designed for modern UK interiors.</h1>
            <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">Bespoke sofas, restaurant seating, reupholstery and commercial furniture with premium craftsmanship and elegant styling.</p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a href="tel:+447448352971" className="inline-flex items-center justify-center rounded-full bg-sky-600 px-6 py-4 text-sm font-semibold text-white transition hover:bg-sky-700">Call Now</a>
              <a href="https://wa.me/447448352971" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-sky-600 bg-white px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-sky-50">WhatsApp Us</a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-950 p-6 text-white shadow-xl shadow-slate-950/10">
                <p className="text-sm uppercase tracking-[0.3em] text-sky-200">Trusted UK service</p>
                <p className="mt-4 text-3xl font-semibold">Fast estimates</p>
                <p className="mt-3 text-sm leading-7 text-slate-300">Responsive project support for bespoke furniture and hospitality fit-outs.</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-sky-50 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-sky-700">Established quality</p>
                <p className="mt-4 text-3xl font-semibold text-slate-950">Premium finishes</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">Luxury fabrics, bespoke detailing, and durable construction.</p>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-slate-100">
            <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80" alt="Premium sofa" className="h-full w-full object-cover" />
          </div>
        </section>

        <section className="mt-20 space-y-6">
          <div className="flex items-center justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Featured Services</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950">Comprehensive furniture services</h2>
            </div>
            <Link href="/services" className="text-sm font-semibold text-sky-600 transition hover:text-sky-700">View all services →</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredServices.map((service) => (
              <ServiceCard key={service.title} title={service.title} description={service.description} icon={service.icon} />
            ))}
          </div>
        </section>

        <section className="mt-20 space-y-6">
          <div className="flex items-center justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Featured Products</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950">Luxury seating and furniture pieces</h2>
            </div>
            <Link href="/products" className="text-sm font-semibold text-sky-600 transition hover:text-sky-700">Browse products →</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} title={product.title} description={product.description} price={product.price} image={product.images[0]} slug={product.slug} />
            ))}
          </div>
        </section>

        <section className="mt-20 grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-sky-600">Why Choose Us</div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
                <p className="text-sm font-semibold text-slate-950">Premium materials</p>
                <p className="mt-4 text-sm leading-7 text-slate-600">High-quality fabric, leather and foam selections for every project.</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
                <p className="text-sm font-semibold text-slate-950">Tailored service</p>
                <p className="mt-4 text-sm leading-7 text-slate-600">Custom dimensions, finishes, and project support from start to completion.</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
                <p className="text-sm font-semibold text-slate-950">Commercial ready</p>
                <p className="mt-4 text-sm leading-7 text-slate-600">Built for restaurants, bars, hotels, and premium residential interiors.</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
                <p className="text-sm font-semibold text-slate-950">Fast quotes</p>
                <p className="mt-4 text-sm leading-7 text-slate-600">Quick responses to quote requests and detailed project proposals.</p>
              </div>
            </div>
          </div>
          <div className="rounded-[2.5rem] bg-sky-600 p-8 text-white shadow-xl">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-100">The Metric Sofas approach</p>
            <h2 className="mt-4 text-3xl font-semibold">Design, craft and install with care.</h2>
            <p className="mt-4 text-sm leading-7 text-sky-100">Our team combines modern furniture design with hands-on upholstery experience to deliver lasting comfort and aesthetics.</p>
            <div className="mt-8 grid gap-4">
              <div className="rounded-3xl bg-slate-950/10 p-6">
                <p className="text-sm font-semibold">Consultation</p>
                <p className="mt-2 text-sm leading-7 text-sky-100">Discuss your brief, fabric choices and timelines.</p>
              </div>
              <div className="rounded-3xl bg-slate-950/10 p-6">
                <p className="text-sm font-semibold">Production</p>
                <p className="mt-2 text-sm leading-7 text-sky-100">Built in the UK with premium craftsmanship.</p>
              </div>
              <div className="rounded-3xl bg-slate-950/10 p-6">
                <p className="text-sm font-semibold">Delivery</p>
                <p className="mt-2 text-sm leading-7 text-sky-100">Professional installation for a flawless finish.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-6">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Testimonials</p>
                <h2 className="mt-3 text-3xl font-semibold text-slate-950">What clients say about Metric Sofas</h2>
              </div>
              <Link href="/contact" className="text-sm font-semibold text-sky-600 transition hover:text-sky-700">Contact us →</Link>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {testimonials.map((item) => (
                <TestimonialCard key={item.name} name={item.name} quote={item.quote} role={item.role} />
              ))}
            </div>
          </div>
        </section>

        <section className="mt-20 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2.5rem] border border-slate-200 bg-slate-100 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
            <h2 className="text-3xl font-semibold text-slate-950">Instagram inspiration</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">A selection of recent projects showing our upholstered seating and interiors.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="h-64 overflow-hidden rounded-[2rem] bg-white shadow-lg"><img src="https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=80" alt="Instagram 1" className="h-full w-full object-cover" /></div>
              <div className="h-64 overflow-hidden rounded-[2rem] bg-white shadow-lg"><img src="https://images.unsplash.com/photo-1549187774-b4e9b0445b5c?auto=format&fit=crop&w=900&q=80" alt="Instagram 2" className="h-full w-full object-cover" /></div>
              <div className="h-64 overflow-hidden rounded-[2rem] bg-white shadow-lg"><img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80" alt="Instagram 3" className="h-full w-full object-cover" /></div>
              <div className="h-64 overflow-hidden rounded-[2rem] bg-white shadow-lg"><img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80" alt="Instagram 4" className="h-full w-full object-cover" /></div>
            </div>
          </div>
          <div className="rounded-[2.5rem] bg-slate-950 p-10 text-white shadow-[0_24px_80px_rgba(15,23,42,0.18)]">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300">Ready to start?</p>
            <h2 className="mt-6 text-3xl font-semibold">Request a quote or speak to our team today.</h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">For commercial projects, residential reupholstery or custom interior furniture, we provide tailored advice and fast proposals.</p>
            <div className="mt-8 space-y-4">
              <a href="/quote" className="block rounded-full bg-sky-600 px-6 py-4 text-center text-sm font-semibold text-white transition hover:bg-sky-500">Request a Quote</a>
              <a href="mailto:Metricsofas@gmail.com" className="block rounded-full border border-slate-700 px-6 py-4 text-center text-sm font-semibold text-white transition hover:bg-slate-900/90">Email Us</a>
            </div>
          </div>
        </section>

        <section className="mt-20 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-8 rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
            <h2 className="text-3xl font-semibold text-slate-950">Frequently asked questions</h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details key={faq.question} className="rounded-3xl border border-slate-200 p-6">
                  <summary className="cursor-pointer text-lg font-semibold text-slate-950">{faq.question}</summary>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="rounded-[2.5rem] border border-slate-200 bg-slate-100 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
            <h2 className="text-3xl font-semibold text-slate-950">Contact Metric Sofas</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">Call, WhatsApp or email us for furniture enquiries and custom projects.</p>
            <div className="mt-8 space-y-4 text-sm text-slate-700">
              <div><p className="font-semibold">Address</p><p>35 Market Street, Watford, WD18 0PN</p></div>
              <div><p className="font-semibold">Phone</p><a href="tel:+447448352971" className="text-sky-600">+44 7448 352971</a></div>
              <div><p className="font-semibold">Email</p><a href="mailto:Metricsofas@gmail.com" className="text-sky-600">Metricsofas@gmail.com</a></div>
              <div><p className="font-semibold">Instagram</p><a href="https://instagram.com/metric.sofas" target="_blank" rel="noreferrer" className="text-sky-600">@metric.sofas</a></div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
