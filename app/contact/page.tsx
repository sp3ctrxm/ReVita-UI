"use client";

import { useState } from "react";
import Link from "next/link";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [grade, setGrade] = useState("2");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function validate() {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Please enter your name.";
    if (!EMAIL_RE.test(email)) e.email = "Please enter a valid email.";
    if (message.trim().length < 10) e.message = "Message must be at least 10 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (validate()) setSent(true);
  }

  return (
    <>
      <section className="bg-gradient-to-b from-green-50 to-mint pb-10 pt-32">
        <div className="container-x text-center">
          <span className="section-tag">Say hello</span>
          <h1 className="section-title">Contact Us 💚</h1>
          <p className="mx-auto mt-3 max-w-xl text-[var(--muted)]">
            Questions, ideas or want to join ReVita with your class? We&apos;d love to hear from you!
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-5">
            {[
              { icon: "📧", title: "Email us", desc: "hello@revita.eco — we answer within 2 school days!" },
              { icon: "🏫", title: "For teachers", desc: "Register your whole class and get a free eco toolkit for lessons." },
              { icon: "💡", title: "Suggest a task", desc: "Have a great eco idea? Tell us — the best suggestions become new missions!" },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 rounded-[22px] border border-green-100 bg-white p-5 shadow-sm">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-2xl">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-head font-bold text-green-900">{item.title}</h3>
                  <p className="text-sm text-[var(--muted)]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-[28px] border border-green-100 bg-white p-7 shadow-[0_20px_50px_rgba(20,83,45,0.1)]">
            {sent ? (
              <div className="py-10 text-center">
                <div className="text-6xl">🎉</div>
                <h2 className="mt-4 font-head text-2xl font-extrabold text-green-900">Message sent!</h2>
                <p className="mt-2 text-[var(--muted)]">
                  Thank you for reaching out! Vita will get back to you soon.
                </p>
                <Link href="/" className="btn btn-ghost mt-6">Back home</Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h2 className="mb-5 font-head text-xl font-bold text-green-900">Send a message</h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cName" className="mb-1 block text-sm font-extrabold text-green-800">Your name</label>
                    <input
                      id="cName"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Anna from 3-B"
                      aria-invalid={!!errors.name}
                      className="w-full rounded-xl border-2 border-green-200 px-4 py-2.5 font-bold outline-none transition-colors focus:border-green-500 focus:ring-2 focus:ring-green-200"
                    />
                    {errors.name && <p className="mt-1 text-xs font-bold text-red-600" role="alert">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="cGrade" className="mb-1 block text-sm font-extrabold text-green-800">Grade</label>
                    <select
                      id="cGrade"
                      value={grade}
                      onChange={(e) => setGrade(e.target.value)}
                      className="w-full rounded-xl border-2 border-green-200 px-4 py-2.5 font-bold outline-none transition-colors focus:border-green-500 focus:ring-2 focus:ring-green-200"
                    >
                      {["1", "2", "3", "4"].map((g) => (
                        <option key={g} value={g}>Grade {g}</option>
                      ))}
                      <option value="teacher">Teacher / Parent</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="cEmail" className="mb-1 block text-sm font-extrabold text-green-800">Email</label>
                    <input
                      id="cEmail"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={!!errors.email}
                      className="w-full rounded-xl border-2 border-green-200 px-4 py-2.5 font-bold outline-none transition-colors focus:border-green-500 focus:ring-2 focus:ring-green-200"
                    />
                    {errors.email && <p className="mt-1 text-xs font-bold text-red-600" role="alert">{errors.email}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="cMsg" className="mb-1 block text-sm font-extrabold text-green-800">Message</label>
                    <textarea
                      id="cMsg"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we help?"
                      aria-invalid={!!errors.message}
                      className="w-full rounded-xl border-2 border-green-200 px-4 py-2.5 font-bold outline-none transition-colors focus:border-green-500 focus:ring-2 focus:ring-green-200"
                    />
                    {errors.message && <p className="mt-1 text-xs font-bold text-red-600" role="alert">{errors.message}</p>}
                  </div>
                </div>
                <button type="submit" className="btn btn-primary mt-6">📨 Send message</button>
                <p className="mt-3 text-xs font-bold text-[var(--muted)]">🛡️ We never share your data. This is a demo form.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
