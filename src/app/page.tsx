"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    location: "",
    need: "Daily care for parent",
    hours: "20-30",
    notes: "",
  });
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Submitting...");
    const res = await fetch("/api/match", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setStatus(data.message);
  };

  return (
    <main className="max-w-3xl mx-auto p-6">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold text-emerald-800">Rural Care Match</h1>
        <p className="text-xl mt-2 text-gray-700">
          Trusted home health aides & caregivers for rural families.
        </p>
        <p className="text-sm text-emerald-600 mt-1">
          Built for places where demand far outstrips local supply.
        </p>
      </header>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-semibold mb-6">Find Care</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input className="w-full border p-3 rounded" placeholder="Your name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
          <input className="w-full border p-3 rounded" placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required />
          <input className="w-full border p-3 rounded" placeholder="County / Town" value={form.location} onChange={e => setForm({...form, location: e.target.value})} required />
          <select className="w-full border p-3 rounded" value={form.need} onChange={e => setForm({...form, need: e.target.value})}>
            <option>Daily care for parent</option>
            <option>Respite care</option>
            <option>Post-hospital support</option>
            <option>Companionship</option>
          </select>
          <input className="w-full border p-3 rounded" placeholder="Hours per week" value={form.hours} onChange={e => setForm({...form, hours: e.target.value})} />
          <textarea className="w-full border p-3 rounded" rows={3} placeholder="Specific needs" value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} />
          <button type="submit" className="w-full bg-emerald-600 text-white py-3 rounded font-medium hover:bg-emerald-700">
            Request Matches
          </button>
        </form>
        {status && <p className="mt-4 text-emerald-700 font-medium">{status}</p>}
      </div>
    </main>
  );
}