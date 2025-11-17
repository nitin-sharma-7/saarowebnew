import React from "react";
import Link from "next/link";

export default function SpecialtyCard({ title, href, description }) {
  return (
    <Link
      href={href}
      className="group block rounded-2xl p-[1px] bg-gradient-to-br from-brand.primary/30 to-brand.accent/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand.primary/50"
      aria-label={`${title} details`}
    >
      <div className="rounded-2xl bg-white p-5 h-full transition shadow-sm border border-gray-100 group-hover:shadow-lg group-hover:-translate-y-0.5">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-brand.accent">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="7" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.6"></rect>
              <path d="M9 7V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
              <path d="M12 10v6M9 13h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-[15px] md:text-base font-semibold text-black group-hover:text-brand.accent truncate">
              {title}
            </h3>
            {description ? (
              <p className="mt-1 text-xs text-gray-600 line-clamp-2">{description}</p>
            ) : null}
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-[#3353CC] group-hover:underline">
              Explore
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="ml-0.5">
                <path d="M8 5l8 7-8 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
