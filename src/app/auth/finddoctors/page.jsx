"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import DoctorCard from "@/components/doctors/DoctorCard";
import DoctorFilters from "@/components/doctors/DoctorFilters";
import { getAllDoctors } from "@/lib/api/doctors";

const PAGE_SIZE = 8;

function FindDoctorsContent() {
  const searchParams = useSearchParams();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [layout, setLayout] = useState("grid");
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    search: "",
    specialization: "All Specializations",
    sort: "fee-asc",
  });

  useEffect(() => {
    const urlSearch = searchParams.get("search") || "";
    const urlSpec = searchParams.get("specialization") || "All Specializations";
    setFilters((prev) => {
      if (prev.search === urlSearch && prev.specialization === urlSpec) return prev;
      return { ...prev, search: urlSearch, specialization: urlSpec };
    });
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    getAllDoctors({
      search: filters.search,
      specialization: filters.specialization,
      sort: filters.sort,
      page,
      limit: PAGE_SIZE,
    })
      .then((data) => setDoctors(data.doctors || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [filters, page]);

  useEffect(() => {
    setPage(1);
  }, [filters.search, filters.specialization, filters.sort]);

  const paginatedDoctors = doctors;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
        Our Clinicians Catalogue
      </h1>
      <p className="text-sm sm:text-base text-gray-500 mt-1">
        Find professional guidance, sort by experience, highest rating, or
        browse by medical specialties.
      </p>

      <div className="mt-6">
        <DoctorFilters
          filters={filters}
          setFilters={setFilters}
          layout={layout}
          setLayout={setLayout}
        />
      </div>

      <div className="mt-8">
        {loading && (
          <p className="text-center text-gray-500 py-10">Loading doctors...</p>
        )}

        {error && (
          <p className="text-center text-red-500 py-10">Error: {error}</p>
        )}

        {!loading && !error && paginatedDoctors.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            No doctors match your search.
          </p>
        )}

        {!loading && !error && paginatedDoctors.length > 0 && (
          <div
            className={
              layout === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                : "flex flex-col gap-4"
            }
          >
            {paginatedDoctors.map((doctor) => (
              <DoctorCard key={doctor._id} doctor={doctor} layout={layout} />
            ))}
          </div>
        )}
      </div>

      {(() => {
        const total = (doctors && doctors.length) || 0;
        const tp = Math.max(1, Math.ceil(total / PAGE_SIZE));
        if (tp <= 1) return null;
        return (
          <div className="mt-10 flex justify-center gap-2">
            {Array.from({ length: tp }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`h-9 w-9 rounded-lg text-sm font-medium ${
                  page === p
                    ? "bg-gray-900 text-white"
                    : "border border-gray-300 text-gray-600 hover:bg-gray-50"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        );
      })()}
    </div>
  );
}

export default function FindDoctorsPage() {
  return (
    <Suspense
      fallback={<p className="text-center text-gray-500 py-10">Loading doctors...</p>}
    >
      <FindDoctorsContent />
    </Suspense>
  );
}