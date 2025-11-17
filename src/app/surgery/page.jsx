"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, Suspense } from "react";
import { surgeryData } from "@/components/data/surgeryData";
import { useSearchParams } from "next/navigation";

// export const metadata = {
//   title: "Top Surgeries | Saaro",
//   description: "View all surgeries and consult experienced doctors.",
// };

function SurgeryContent() {
  const searchParams = useSearchParams();
  const [effectiveCity, setEffectiveCity] = useState("jaipur");

  useEffect(() => {
    const qCity = (searchParams?.get("city") || "")
      .toString()
      .trim()
      .toLowerCase();
    if (qCity) {
      setEffectiveCity(qCity);
      return;
    }
    try {
      const ls = (localStorage.getItem("selectedCity") || "")
        .toString()
        .trim()
        .toLowerCase();
      setEffectiveCity(ls || "jaipur");
    } catch {
      setEffectiveCity("jaipur");
    }
  }, [searchParams?.get("city")]);

  const surgeryJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Top Surgeries",
    numberOfItems: (surgeryData || []).length,
    itemListElement: (surgeryData || []).map((s, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "MedicalProcedure",
        name: s.conditionTitle || s.title,
        medicalSpecialty: s.key,
        url: `https://www.saaro.health/surgery/${s.slug}`,
      },
    })),
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(surgeryJsonLd),
        }}
      />
      <h1 className="text-[28px] md:text-[34px] font-dm text-500 mb-8">
        Top Surgeries
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {surgeryData.map((item) => {
          const img =
            item.infoImage ||
            item.normalImage ||
            item.conditionImage ||
            "/icons/heart.png";
          return (
            <Link
              key={item.slug}
              href={`/${item.slug}/${effectiveCity}`}
              prefetch
              onClick={() => {
                try {
                  localStorage.setItem(
                    "lastSurgery",
                    JSON.stringify({ slug: item.slug, key: item.key || "" })
                  );
                } catch {}
              }}
              className="block"
            >
              <div className="bg-white shadow-sm rounded-xl border border-gray-200 px-6 py-6 flex flex-col items-center justify-between transition hover:shadow-md">
                <Image
                  src={img}
                  alt={item.conditionTitle}
                  width={48}
                  height={48}
                  className="mb-4 object-contain"
                  sizes="(max-width: 640px) 48px, (max-width: 1024px) 48px, 48px"
                />
                <h2 className="font-dm text-[20px] text-500 mb-2 text-center">
                  {item.conditionTitle}
                </h2>
                <p className="text-sm text-gray-500 mb-2 text-center line-clamp-2">
                  {item.title}
                </p>
                <p className="text-[11px] text-purple-600 mb-4">
                  Trusted by 5000+ patients
                </p>
                <span
                  className="px-6 py-1.5 text-purple-600 border border-purple-500 rounded-full hover:bg-purple-50 transition text-sm cursor-pointer select-none"
                  aria-hidden="true"
                >
                  View Doctors
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default function SurgeryIndex() {
  return (
    <Suspense
      fallback={<div className="max-w-7xl mx-auto px-4 py-10">Loading...</div>}
    >
      <SurgeryContent />
    </Suspense>
  );
}
