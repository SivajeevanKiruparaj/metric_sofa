"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AdminLogin() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw data;
      localStorage.setItem("ms_token", data.token);
      router.push("/admin/dashboard");
    } catch (err: any) {
      setError(err?.error || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Navbar />
      <main className="mx-auto max-w-md px-4 py-20 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold">Admin Login</h1>
        <form onSubmit={submit} className="mt-8 space-y-4">
          {error ? <div className="rounded-md bg-red-100 p-3 text-sm text-red-700">{error}</div> : null}
          <input name="username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} placeholder="Username" className="w-full rounded-3xl border border-slate-200 px-4 py-3" />
          <input name="password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Password" className="w-full rounded-3xl border border-slate-200 px-4 py-3" />
          <button type="submit" className="w-full rounded-full bg-slate-950 px-4 py-3 text-white">Sign in</button>
        </form>
      </main>
      <Footer />
    </div>
  );
}
