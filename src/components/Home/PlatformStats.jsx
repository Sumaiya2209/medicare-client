"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getPlatformStats } from "@/lib/api/home";

function CountUp({ target, duration = 2000 }) {
  const safeTarget = Number.isFinite(target) ? target : 0;
  const [count, setCount] = useState(0);

  useEffect(() => {
    const steps = 60;
    const increment = safeTarget / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= safeTarget) {
        setCount(safeTarget);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [safeTarget, duration]);

  return <span>{count.toLocaleString()}</span>;
}

export default function PlatformStats() {
  const [stats, setStats] = useState(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    getPlatformStats()
      .then((data) => setStats(data || null))
      .catch(() => setStats({ doctors: 0, patients: 0, appointments: 0, reviews: 0 }));
  }, []);

  const safeStats = stats || { doctors: 0, patients: 0, appointments: 0, reviews: 0 };
  const statItems = [
    { label: "Verified Doctors", value: safeStats.doctors, suffix: "+" },
    { label: "Happy Patients", value: safeStats.patients, suffix: "+" },
    { label: "Appointments", value: safeStats.appointments, suffix: "+" },
    { label: "Reviews", value: safeStats.reviews, suffix: "+" },
  ];

  return (
    <section className="bg-blue-950 max-w-7xl mx-auto rounded-3xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 md:py-20 lg:py-24 my-8 md:my-16 lg:my-20">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        onViewportEnter={() => setInView(true)}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto text-center"
      >
        <h2 className="text-3xl font-bold text-white mb-2">
          Trusted by Thousands
        </h2>
        <p className="text-emerald-100 mb-10">
          Our platform stats speak for themselves
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {statItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/10 rounded-2xl p-6 text-white"
            >
              <p className="text-4xl font-bold">
                {inView ? (
                  <>
                    <CountUp target={item.value} />
                    {item.suffix}
                  </>
                ) : (
                  "0+"
                )}
              </p>
              <p className="text-emerald-100 mt-1 text-sm">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}