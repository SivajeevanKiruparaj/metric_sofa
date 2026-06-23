"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const serviceTypes = [
  "Restaurant Sofas",
  "Custom Sofas",
  "Dining Chairs",
  "Tables",
  "Wall Panels",
  "Curtains",
  "Reupholstery",
  "Sofa Replacement",
  "Alterations",
];

export default function QuotePage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: serviceTypes[0],
    description: "",
    image: null as File | null,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({ ...formState, [event.target.name]: event.target.value });
  };

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormState({ ...formState, image: event.target.files?.[0] || null });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    let imageUrl = "";
    if (formState.image) {
      // upload to backend public upload endpoint
      const data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(formState.image as File);
      });

      const uploadRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/upload/public`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data }),
      });
      const uploadJson = await uploadRes.json();
      imageUrl = uploadJson.imageUrl || "";
    }

    const requestBody = {
      name: formState.name,
      email: formState.email,
      phone: formState.phone,
      serviceType: formState.serviceType,
      description: formState.description,
      imageUrl,
    };

    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/quotes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestBody),
    });

    setSubmitted(true);
    setFormState({ name: "", email: "", phone: "", serviceType: serviceTypes[0], description: "", image: null });
  };

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-6 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Request a quote</p>
          <h1 className="text-4xl font-semibold text-slate-950 sm:text-5xl">Tell us about your project and receive a tailored estimate.</h1>
          <p className="max-w-2xl mx-auto text-base leading-8 text-slate-600">Complete the form below with your details and design brief. Upload an image to help our team provide an accurate quote.</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-12 space-y-6 rounded-[2.5rem] border border-slate-200 bg-slate-50 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
          {submitted ? <div className="rounded-3xl bg-sky-100 p-4 text-sm text-slate-900">Quote request submitted. Our team will contact you soon.</div> : null}

          <div className="grid gap-6 sm:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Name
              <input name="name" value={formState.name} onChange={handleChange} required className="w-full rounded-3xl border border-slate-200 bg-white px-5 py-3 text-sm text-slate-950 outline-none transition focus:border-sky-400" />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Phone
              <input name="phone" value={formState.phone} onChange={handleChange} required className="w-full rounded-3xl border border-slate-200 bg-white px-5 py-3 text-sm text-slate-950 outline-none transition focus:border-sky-400" />
            </label>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Email
              <input type="email" name="email" value={formState.email} onChange={handleChange} required className="w-full rounded-3xl border border-slate-200 bg-white px-5 py-3 text-sm text-slate-950 outline-none transition focus:border-sky-400" />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Service Type
              <select name="serviceType" value={formState.serviceType} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-white px-5 py-3 text-sm text-slate-950 outline-none transition focus:border-sky-400">
                {serviceTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="space-y-2 text-sm font-medium text-slate-700">
            <label>Description</label>
            <textarea name="description" value={formState.description} onChange={handleChange} rows={5} required className="w-full rounded-3xl border border-slate-200 bg-white px-5 py-3 text-sm text-slate-950 outline-none transition focus:border-sky-400" />
          </div>
          <div className="space-y-2 text-sm font-medium text-slate-700">
            <label>Upload Image</label>
            <input type="file" accept="image/*" onChange={handleFile} className="w-full rounded-3xl border border-slate-200 bg-white px-5 py-3 text-sm text-slate-950 outline-none" />
          </div>
          <button type="submit" className="inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800">Submit Request</button>
        </form>
      </main>
      <Footer />
    </div>
  );
}
