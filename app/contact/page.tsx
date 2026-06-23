import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_0.7fr] lg:items-start">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Contact</p>
            <h1 className="mt-4 text-4xl font-semibold text-slate-950 sm:text-5xl">Get in touch for custom furniture or commercial projects.</h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-600">Whether you need a custom quote, project advice, or order information, we’re available by phone, email or WhatsApp.</p>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              <div className="rounded-[2rem] border border-slate-200 bg-slate-100 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
                <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Phone</p>
                <a href="tel:+447448352971" className="mt-4 block text-xl font-semibold text-slate-950">+44 7448 352971</a>
              </div>
              <div className="rounded-[2rem] border border-slate-200 bg-slate-100 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
                <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Email</p>
                <a href="mailto:Metricsofas@gmail.com" className="mt-4 block text-xl font-semibold text-slate-950">Metricsofas@gmail.com</a>
              </div>
            </div>
            <div className="mt-12 space-y-4">
              <a href="https://wa.me/447448352971" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-sky-600 px-6 py-4 text-sm font-semibold text-white transition hover:bg-sky-500">WhatsApp Message</a>
              <a href="mailto:Metricsofas@gmail.com" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-4 text-sm font-semibold text-slate-950 transition hover:border-sky-300">Send Email</a>
            </div>
          </div>
          <div className="rounded-[2.5rem] border border-slate-200 bg-slate-100 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
            <h2 className="text-3xl font-semibold text-slate-950">Visit our workshop</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">35 Market Street, Watford, WD18 0PN, United Kingdom</p>
            <div className="mt-6 overflow-hidden rounded-[2rem] border border-slate-200">
              <iframe
                title="Metric Sofas Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2481.4295588033437!2d-0.38798028408635646!3d51.65778947967595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487657cea9b4eac9%3A0x5691a7f254a22d9a!2s35%20Market%20St%2C%20Watford%20WD18%200PN%2C%20UK!5e0!3m2!1sen!2sus!4v1715417431580!5m2!1sen!2sus"
                width="100%"
                height="320"
                className="border-0"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
