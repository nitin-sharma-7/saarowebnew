"use client";
import React, { useEffect, useState } from "react";

import DoctorProfile from "@/components/DoctorProfile";
import { doctorDummyData } from "@/components/data/doctorDummyData";
import { toSlug } from "@/utils/slug";

// export function generateMetadata({ params }) {
//   const { slug } = React.use(params);

//   const doctor =
//     (doctorDummyData || []).find((d) => toSlug(d.name) === slug) || null;

//   if (!doctor) {
//     return {
//       title: "Doctor Not Found | Saaro Health",
//       description: "The doctor you are looking for does not exist.",
//     };
//   }

//   return {
//     title: `${doctor.name} | Saaro`,
//     description: `${doctor.name} - ${doctor.qualification || ""} • ${
//       doctor.experience || ""
//     }`,
//   };
// }

export default function DoctorProfilePage({ params }) {
  const { slug } = React.use(params);
  const [doctor, setDoctors] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resp = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/doctors/${slug}`
        );

        const data = await resp.json();
        setDoctors(data?.data?.doctor);
        console.log("Fetched doctor data:", data?.data?.doctor);
      } catch (error) {
        console.error("Error fetching doctors:", error);
      }
    };

    fetchData();
  }, []);

  // const doctor =
  //   (doctor || []).find((d) => toSlug(d._id) === slug) || null;

  if (!doctor) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-xl font-semibold mb-2">Doctor not found</h1>
        <p className="text-gray-600">
          The doctor you are looking for does not exist or the link is
          incorrect.
        </p>
      </div>
    );
  }

  // JSON-LD schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: doctor.name,
    medicalSpecialty: doctor.speciality || undefined,
    telephone: doctor.contact || undefined,
    address:
      doctor.city || doctor.clinicAddress
        ? {
            "@type": "PostalAddress",
            streetAddress: doctor.clinicAddress || undefined,
            addressLocality: doctor.city || undefined,
            addressCountry: "IN",
          }
        : undefined,
    aggregateRating: doctor.rating
      ? {
          "@type": "AggregateRating",
          ratingValue: Number(doctor.rating),
          reviewCount: Number(doctor.reviews || 0),
        }
      : undefined,
  };

  // Normalize phone for wa.me
  const rawPhone = (doctor.contact || "").replace(/[^\d+]/g, "");
  const waPhone = rawPhone.replace(/^\+/, "");
  const waText = encodeURIComponent(
    `Hello, I'm interested in booking a consultation with ${doctor.name}.`
  );

  return (
    <div className="relative min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <DoctorProfile doctor={doctor} />

      {/* Sticky CTA Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40">
        <div className="mx-auto max-w-7xl px-4 pb-[calc(env(safe-area-inset-bottom)+1rem)]">
          <div className="bg-white border border-gray-200 shadow-lg rounded-xl p-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-sm font-semibold text-gray-900 truncate">
                {doctor.name}
              </div>
              <div className="text-xs text-gray-600 truncate">
                {doctor.speciality || doctor.qualification}
              </div>
            </div>
            <div className="flex items-center gap-2">
              {rawPhone && (
                <a
                  href={`tel:${rawPhone}`}
                  className="px-3 py-2 text-sm font-medium rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  Call
                </a>
              )}
              {waPhone && (
                <a
                  href={`https://wa.me/${waPhone}?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 text-sm font-medium rounded-lg bg-green-600 text-white hover:bg-green-700"
                >
                  WhatsApp
                </a>
              )}
              <a
                href="#book"
                className="px-4 py-2 text-sm font-medium rounded-lg bg-purple-600 text-white hover:bg-purple-700"
              >
                Book Free Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// export async function generateStaticParams() {
//   const paths = (doctorDummyData || []).map((d) => ({
//     slug: toSlug(d.name),
//   }));
//   return paths;
// }
