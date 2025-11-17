"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { toSlug } from "@/utils/slug";

// Function to group doctors by specialty and count them
function getSpecialtiesWithDoctorCount(doctors) {
  const specialtyCounts = {};

  doctors.forEach((doc) => {
    // Check if specialization exists
    if (!doc.specialization) return;

    // Use the specialization directly (it's a single value in your API)
    const specialty = doc.specialization.trim();

    // Use the specialty as key, or "Other" if specialty is empty
    const key = specialty || "Other";

    // Increment count for this specialty
    if (!specialtyCounts[key]) {
      specialtyCounts[key] = 0;
    }

    specialtyCounts[key]++;
  });

  return specialtyCounts;
}

export default function DoctorsIndex() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const resp = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/doctors`
        );

        if (!resp.ok) {
          throw new Error("Failed to fetch doctors");
        }

        const data = await resp.json();
        console.log("Fetched doctors:", data?.data?.doctors);
        setDoctors(data?.data?.doctors || []);
      } catch (error) {
        console.error("Error fetching doctors:", error);
        setError(error.message);
        setDoctors([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-10 py-10">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading doctors...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-10 py-10">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Get specialties with doctor counts
  const specialtiesWithCounts = getSpecialtiesWithDoctorCount(doctors);

  // Sort specialties by doctor count (descending) and then alphabetically
  const sortedSpecialties = Object.entries(specialtiesWithCounts).sort(
    (a, b) => {
      // First sort by count (descending)
      if (b[1] !== a[1]) {
        return b[1] - a[1];
      }
      // If counts are equal, sort alphabetically
      return a[0].localeCompare(b[0]);
    }
  );

  const doctorsJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Doctors",
    numberOfItems: doctors.length,
    itemListElement: doctors.map((d, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Physician",
        name: d.name,
        medicalSpecialty: d.specialization,
        address: {
          "@type": "PostalAddress",
          addressLocality: d.city,
          streetAddress: d.clinicAddress || d.address,
          addressCountry: "IN",
        },
        url: `https://www.saaro.health/doctors/${toSlug(d.name)}`,
      },
    })),
  };

  return (
    <div className="max-w-7xl mx-auto px-10 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(doctorsJsonLd),
        }}
      />

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Find Doctors by Specialty</h1>
        <p className="text-gray-600">
          Browse {doctors.length} doctors across{" "}
          {Object.keys(specialtiesWithCounts).length} specialties
        </p>
      </div>

      {/* Render specialty cards with doctor counts */}
      {sortedSpecialties.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600">No doctors available at the moment.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedSpecialties.map(([specialty, count]) => {
            const specialtySlug = toSlug(specialty);
            return (
              <Link
                key={specialty}
                href={`/doctors/${specialtySlug}`}
                className="block"
              >
                <div className="border rounded-lg p-6 bg-white hover:shadow-lg transition cursor-pointer h-full flex justify-between items-center">
                  <h2 className="font-medium text-lg capitalize">
                    {specialty}
                  </h2>
                  <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full whitespace-nowrap ml-4">
                    {count} {count === 1 ? "doctor" : "doctors"}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
