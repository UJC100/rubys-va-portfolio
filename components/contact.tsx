
"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = async () => {
    await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify(form),
    });

    alert("Message sent!");
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-3xl mx-auto">
      <h2 className="text-3xl font-semibold">Contact</h2>

      <div className="mt-6 space-y-4">
        <input
          className="w-full p-3 border rounded"
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="w-full p-3 border rounded"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <textarea
          className="w-full p-3 border rounded"
          placeholder="Message"
          rows={5}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />

        <button
          onClick={handleSubmit}
          className="px-6 py-3 bg-black text-white rounded"
        >
          Send Message
        </button>
      </div>
    </section>
  );
}