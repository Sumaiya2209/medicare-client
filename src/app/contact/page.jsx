"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Clock3,
  Headphones,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

const contactOptions = [
  {
    icon: Mail,
    title: "Email our team",
    detail: "support@medicareconnect.com",
    href: "mailto:support@medicareconnect.com",
  },
  {
    icon: Phone,
    title: "Call us",
    detail: "+880 1234 567 890",
    href: "tel:+8801234567890",
  },
  {
    icon: MapPin,
    title: "Our location",
    detail: "Dhaka, Bangladesh",
    href: "https://maps.google.com/?q=Dhaka,Bangladesh",
  },
];

const faqs = [
  {
    question: "How do I book an appointment?",
    answer:
      "Browse doctors, open a profile to review the available information, and choose an appointment time that works for you.",
  },
  {
    question: "Where can I see my appointment or payment details?",
    answer:
      "After signing in, use your patient dashboard to review upcoming appointments and payment history.",
  },
  {
    question: "I am a doctor. How can I join MediCare Connect?",
    answer:
      "Create an account and choose the doctor role. You can then complete your professional profile and manage your schedule from your dashboard.",
  },
];

export default function ContactPage() {
  const [notice, setNotice] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const topic = formData.get("topic");
    const message = formData.get("message");
    const subject = encodeURIComponent(`MediCare Connect: ${topic}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href = `mailto:support@medicareconnect.com?subject=${subject}&body=${body}`;
    setNotice("Your email app should open with your message ready to send.");
  };

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-950 via-[#12345b] to-cyan-900 text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-blue-100">
            <Headphones size={16} aria-hidden="true" />
            We are here to help
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Let&apos;s make your next step in care a little easier.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg sm:leading-8">
            Have a question about appointments, your account, or using the
            platform? Get in touch and our support team will be glad to help.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="grid gap-5 md:grid-cols-3">
          {contactOptions.map(({ icon: Icon, title, detail, href }) => (
            <a
              key={title}
              href={href}
              target={href.startsWith("https://") ? "_blank" : undefined}
              rel={href.startsWith("https://") ? "noreferrer" : undefined}
              className="group flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md sm:p-6"
            >
              <span className="rounded-xl bg-blue-50 p-3 text-blue-800 transition group-hover:bg-blue-100">
                <Icon size={22} aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-gray-900">
                  {title}
                </span>
                <span className="mt-1 block text-sm text-gray-600">
                  {detail}
                </span>
              </span>
            </a>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-9">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">
                Send us a message
              </p>
              <h2 className="mt-3 text-2xl font-bold text-gray-900 sm:text-3xl">
                How can we help?
              </h2>
              <p className="mt-3 leading-7 text-gray-600">
                Fill in the details below. Your default email app will open with
                your message ready to send.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-gray-700">
                  Your name
                  <input
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={100}
                    className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 text-base outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                    placeholder="e.g. Alex Morgan"
                  />
                </label>
                <label className="block text-sm font-medium text-gray-700">
                  Email address
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 text-base outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                    placeholder="you@example.com"
                  />
                </label>
              </div>

              <label className="block text-sm font-medium text-gray-700">
                What is this about?
                <select
                  name="topic"
                  defaultValue="General question"
                  className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 text-base outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                >
                  <option>General question</option>
                  <option>Appointments</option>
                  <option>Account support</option>
                  <option>Doctor registration</option>
                  <option>Payments</option>
                </select>
              </label>

              <label className="block text-sm font-medium text-gray-700">
                Message
                <textarea
                  name="message"
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={5}
                  className="mt-2 w-full resize-y rounded-xl border border-gray-300 px-4 py-3 text-base outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                  placeholder="Tell us a little more about how we can help..."
                />
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-950 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-900 sm:w-auto"
              >
                <Send size={17} aria-hidden="true" />
                Prepare email
              </button>
              {notice && (
                <p role="status" className="text-sm text-blue-800">
                  {notice}
                </p>
              )}
            </form>
          </div>

          <aside>
            <div className="rounded-3xl bg-gray-50 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="rounded-xl bg-white p-3 text-blue-800 shadow-sm">
                  <Clock3 size={22} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Support hours
                  </p>
                  <h2 className="font-semibold text-gray-900">
                    We are ready to listen
                  </h2>
                </div>
              </div>
              <p className="mt-5 leading-7 text-gray-600">
                Send us an email any time. For urgent medical emergencies,
                contact your local emergency services immediately.
              </p>
              <a
                href="tel:999"
                className="mt-5 inline-flex items-center gap-2 font-semibold text-red-700 hover:text-red-800"
              >
                Emergency hotline: 999 <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">
                Frequently asked
              </p>
              <h2 className="mt-3 text-2xl font-bold text-gray-900">
                Quick answers
              </h2>
              <div className="mt-5 divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white px-5">
                {faqs.map((faq) => (
                  <details key={faq.question} className="group py-4">
                    <summary className="cursor-pointer list-none pr-6 font-semibold text-gray-900 marker:hidden">
                      <span className="flex items-center justify-between gap-3">
                        {faq.question}
                        <span className="text-xl text-blue-700 transition group-open:rotate-45">
                          +
                        </span>
                      </span>
                    </summary>
                    <p className="mt-3 pr-6 text-sm leading-6 text-gray-600">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            <p className="mt-6 text-sm text-gray-600">
              Looking for a doctor instead?{" "}
              <Link
                href="/auth/finddoctors"
                className="font-semibold text-blue-800 hover:underline"
              >
                Browse available doctors
              </Link>
              .
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
