import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck2,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

const values = [
  {
    icon: HeartHandshake,
    title: "Care that feels personal",
    description:
      "Healthcare is about people. We make it easier to find the right professional and feel prepared for every visit.",
  },
  {
    icon: ShieldCheck,
    title: "Clarity at every step",
    description:
      "From doctor details to appointment status and payment history, the information you need stays easy to find.",
  },
  {
    icon: Stethoscope,
    title: "Care for every role",
    description:
      "Patients, doctors, and care teams each get tools shaped around the way they use the platform.",
  },
];

const steps = [
  {
    number: "01",
    title: "Find your doctor",
    description:
      "Explore doctors by specialty and compare the details that matter to you.",
  },
  {
    number: "02",
    title: "Choose a time",
    description:
      "Review availability and request an appointment that fits your schedule.",
  },
  {
    number: "03",
    title: "Stay in control",
    description:
      "Keep track of appointments, payments, and follow-up information from your dashboard.",
  },
];

export default function AboutPage() {
  return (
    <div className="overflow-hidden">
      <section className="relative bg-[#0B1F3A] text-white">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-48 left-1/4 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:px-10">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-blue-100">
              <HeartHandshake size={16} aria-hidden="true" />
              Healthcare, made more connected
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Better care starts with a simpler way to connect.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg sm:leading-8">
              MediCare Connect brings patients and healthcare professionals
              together with straightforward doctor discovery, appointment
              booking, and tools to manage care along the way.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/auth/finddoctors"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-[#0B1F3A] transition hover:bg-blue-50"
              >
                Find a doctor <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Talk to our team
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="rounded-[2rem] border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur sm:p-7">
              <div className="flex items-center justify-between border-b border-white/15 pb-5">
                <div>
                  <p className="text-sm text-blue-100">Your care journey</p>
                  <h2 className="mt-1 text-xl font-semibold">All in one place</h2>
                </div>
                <div className="rounded-2xl bg-cyan-300/15 p-3 text-cyan-200">
                  <CalendarCheck2 size={26} aria-hidden="true" />
                </div>
              </div>
              <div className="space-y-4 pt-5">
                {steps.map((step) => (
                  <div
                    key={step.number}
                    className="flex gap-4 rounded-2xl bg-[#07172c]/50 p-4"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sm font-bold text-cyan-200">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-semibold">{step.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-blue-100">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 -z-10 h-32 w-32 rounded-full bg-cyan-400/30 blur-2xl" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
            What guides us
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Built around the people behind every appointment
          </h2>
          <p className="mt-5 text-base leading-7 text-gray-600">
            Finding care and managing it should feel clear, considered, and
            human. That belief shapes every part of MediCare Connect.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {values.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="inline-flex rounded-2xl bg-blue-50 p-3 text-blue-800">
                <Icon size={24} aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-gray-900">
                {title}
              </h3>
              <p className="mt-3 leading-7 text-gray-600">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-gray-200 bg-gray-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
              Our approach
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Less time figuring things out. More time focused on care.
            </h2>
            <p className="mt-5 leading-7 text-gray-600">
              We bring essential steps into one connected experience, so you
              can move from searching for a doctor to keeping up with your
              appointments without losing track.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-gray-200 bg-white p-5"
              >
                <span className="text-sm font-bold text-blue-700">
                  {step.number}
                </span>
                <h3 className="mt-3 font-semibold text-gray-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-blue-950 px-7 py-9 text-white sm:px-10 sm:py-12 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Ready to take the next step?
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-blue-100">
              Browse doctors and find care that fits your needs.
            </p>
          </div>
          <Link
            href="/auth/finddoctors"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-blue-950 transition hover:bg-blue-50"
          >
            Explore doctors <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
