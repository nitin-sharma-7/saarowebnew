"use client";
import React, { useEffect, useState } from "react";
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { surgeryData } from '@/components/data/surgeryData';

const surgeries = [
  { title: "Piles Surgery", slug: "piles-surgery", icon: "/surgery/piles/piles.png", description: "Lap repair" },
  { title: "Circumcision", slug: "circumcision", icon: "/misc/peni.png", description: "Day-care circumcision" },
  { title: "Cataract", slug: "cataract", icon: "/surgery/cataract/cataractLogo.png", description: "Laser treatment" },
  { title: "Gynecomastia", slug: "gynecomastia", icon: "/surgery/gynecomastia/gynecomastiaLogo.png", description: "Lap repair" },
  { title: "Ovarian Cyst", slug: "ovarian-cyst", icon: "/surgery/ovarianCyst/ovarianCystLogo.png", description: "Lap repair" },
  { title: "Kidney Stones", slug: "kidney-stones", icon: "/surgery/kidneyStones/kidneyStonesLogo.png", description: "Lap repair" },
];

const TopSurgeries = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [effectiveCity, setEffectiveCity] = useState('jaipur');

  useEffect(() => {
    const qCity = (searchParams.get('city') || '').toString().trim().toLowerCase();
    if (qCity) {
      setEffectiveCity(qCity);
      return;
    }
    try {
      const ls = (localStorage.getItem('selectedCity') || '').toString().trim().toLowerCase();
      setEffectiveCity(ls || 'jaipur');
    } catch {
      setEffectiveCity('jaipur');
    }
  }, [searchParams.get('city')]);
  return (
    <section className="py-12 bg-white text-center">
      <h2 className="text-[30px] md:text-[40px] text-500 font-dm  mb-10">Top Surgeries</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4 max-w-6xl mx-auto">
        {surgeries.map((item, index) => (
          <Link
            href={`/${item.slug}/${encodeURIComponent(effectiveCity)}`}
            prefetch
            onMouseEnter={() => router.prefetch?.(`/${item.slug}/${encodeURIComponent(effectiveCity)}`)}
            onClick={() => {
              try {
                const s = surgeryData.find((x) => x.slug === item.slug);
                localStorage.setItem('lastSurgery', JSON.stringify({ slug: item.slug, key: s?.key || '' }));
              } catch {}
            }}
            key={index}
            aria-label={`${item.title} - view details`}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded-xl"
          >
            <div
              className="bg-white shadow-sm rounded-xl border border-gray-200 px-6 py-6 flex flex-col items-center justify-between transition hover:shadow-md"
            >
              <img
                src={`${item.icon}`}
                alt={item.title}
                loading="lazy"
                className="w-12 h-12 mb-4"
              />
              <h3 className="font-dm  text-[22px] text-500 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-500 mb-2">
                {item.description}
              </p>
              <p className="text-[11px] text-purple-600 mb-4">Trusted by 5000+ patients</p>
              <span className="px-6 py-1.5 text-purple-600 border border-purple-500 rounded-full hover:bg-purple-50 transition text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 cursor-pointer select-none" aria-hidden="true">
                View Doctors
              </span>
            </div>
          </Link>
        ))}
      </div>

      <Link 
        href={`/surgery`} 
        prefetch 
        className="focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded-full" 
        aria-label="View all surgeries"
      >
        <button className="mt-10 h-[50px] w-[290px] px-8 py-2 text-purple-600 border border-purple-500 rounded-full hover:bg-purple-50 transition text-sm focus:outline-none focus:ring-2 focus:ring-purple-400">
          View All
        </button>
      </Link>
    </section>
  );
};

export default TopSurgeries;