"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { API_BASE } from "@/components/admin/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem("ms_token");
    if (!token) {
      window.location.href = "/admin/login";
      return;
    }

    fetch(`${API_BASE}/dashboard/stats`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then(setStats)
      .catch(() => setStats(null));
  }, []);

  const logout = () => {
    localStorage.removeItem("ms_token");
    window.location.href = "/admin/login";
  };

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold">Admin Dashboard</h1>
          <div>
            <button onClick={logout} className="rounded-full border border-slate-200 px-4 py-2">Logout</button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 p-6 text-center">
            <div className="text-sm text-slate-500">Products</div>
            <div className="mt-2 text-2xl font-semibold">{stats?.totalProducts ?? "—"}</div>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6 text-center">
            <div className="text-sm text-slate-500">Gallery images</div>
            <div className="mt-2 text-2xl font-semibold">{stats?.totalGalleryImages ?? "—"}</div>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6 text-center">
            <div className="text-sm text-slate-500">Enquiries</div>
            <div className="mt-2 text-2xl font-semibold">{stats?.totalEnquiries ?? "—"}</div>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6 text-center">
            <div className="text-sm text-slate-500">Quote requests</div>
            <div className="mt-2 text-2xl font-semibold">{stats?.totalQuoteRequests ?? "—"}</div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <a href="/admin/products" className="rounded-2xl border border-slate-200 p-6 text-center">Manage Products</a>
          <a href="/admin/gallery" className="rounded-2xl border border-slate-200 p-6 text-center">Manage Gallery</a>
          <a href="/admin/quotes" className="rounded-2xl border border-slate-200 p-6 text-center">View Quotes</a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
