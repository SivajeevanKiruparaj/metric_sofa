import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8 lg:flex-row lg:justify-between">
        <div className="space-y-4">
          <div className="text-xl font-semibold text-white">Metric Sofas</div>
          <p className="max-w-xl text-sm leading-6">
            Premium bespoke furniture, upholstery, and commercial seating solutions for restaurants and homes.
          </p>
          <div className="space-y-1 text-sm leading-6">
            <p>35 Market Street</p>
            <p>Watford, WD18 0PN</p>
            <p>United Kingdom</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Company</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li><Link href="/about">About</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Services</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>Restaurant Sofas</li>
              <li>Custom Sofas</li>
              <li>Reupholstery</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>+44 7448 352971</li>
              <li>Metricsofas@gmail.com</li>
              <li>metric.sofas</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800 bg-slate-950/90 px-4 py-4 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} Metric Sofas. Crafted for comfort, luxury, and business success.
      </div>
    </footer>
  );
}
