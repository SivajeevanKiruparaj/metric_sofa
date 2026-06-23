"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { API_BASE } from "@/components/admin/api";

export default function AdminProducts() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: "", category: "Custom Sofas", price: "0", description: "" });

  useEffect(() => {
    const token = localStorage.getItem("ms_token");
    if (!token) {
  window.location.href = "/admin/login";
  return;
}
    fetch(`${API_BASE}/products`)
      .then((r) => r.json())
      .then((data) => setProducts(data))
      .finally(() => setLoading(false));
  }, []);

  const createProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("ms_token");
    if (!token) return (window.location.href = "/admin/login");

    const payload = { ...form, price: Number(form.price), images: [], featured: false };
    const res = await fetch(`${API_BASE}/products`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify(payload) });
    const data = await res.json();
    setProducts((p) => [data, ...p]);
    setForm({ title: "", category: "Custom Sofas", price: "0", description: "" });
  };

  const deleteProduct = async (id: string) => {
    const token = localStorage.getItem("ms_token");
    if (!token) return (window.location.href = "/admin/login");
    await fetch(`${API_BASE}/products/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
    setProducts((p) => p.filter((x) => x._id !== id));
  };

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-semibold">Manage Products</h1>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div>
            <form onSubmit={createProduct} className="space-y-4">
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Title" className="w-full rounded-3xl border border-slate-200 px-4 py-3" />
              <input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="Price" className="w-full rounded-3xl border border-slate-200 px-4 py-3" />
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-3xl border border-slate-200 px-4 py-3">
                <option>Custom Sofas</option>
                <option>Dining Chairs</option>
                <option>Tables</option>
                <option>Wall Panels</option>
                <option>Curtains</option>
              </select>
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" className="w-full rounded-3xl border border-slate-200 px-4 py-3" />
              <button type="submit" className="rounded-full bg-slate-950 px-4 py-3 text-white">Add product</button>
            </form>
          </div>
          <div>
            {loading ? (
              <div>Loading…</div>
            ) : (
              <div className="space-y-4">
                {products.map((p) => (
                  <div key={p._id} className="flex items-center justify-between rounded-2xl border border-slate-200 p-4">
                    <div>
                      <div className="font-semibold">{p.title}</div>
                      <div className="text-sm text-slate-500">£{p.price} • {p.category}</div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => deleteProduct(p._id)} className="rounded-full border border-red-200 px-3 py-2 text-red-600">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
