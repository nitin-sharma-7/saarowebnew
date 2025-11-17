import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { toSlug } from '@/utils/slug';

export default function DoctorsComparisonTable({ title, rows = [] }) {
  return (
    <section className="px-4 md:px-20 py-10">
      {title && (
        <h3 className="text-center text-xl md:text-2xl font-semibold mb-6">
          {title}
        </h3>
      )}

      <div className="overflow-hidden rounded-2xl border border-gray-200">
        {/* Header */}
        <div className="hidden md:grid grid-cols-5 bg-white border-b border-gray-200 px-6 py-4 text-sm text-gray-500">
          <div>Name</div>
          <div>Experience</div>
          <div>Rating</div>
          <div>Consultation Fee</div>
          <div></div>
        </div>

        {/* Rows */}
        <ul className="divide-y divide-gray-200">
          {rows.map((r, idx) => {
            const slug = toSlug(r.name || '');
            const profileHref = ROUTES?.doctorProfile ? ROUTES.doctorProfile(slug) : `/doctors/${slug}`;
            return (
              <li key={idx} className="grid grid-cols-1 md:grid-cols-5 items-center px-4 md:px-6 py-4 bg-white">
                <div className="font-medium text-gray-900">{r.name}</div>
                <div className="text-gray-700 mt-2 md:mt-0">{r.experienceYears}+ yrs</div>
                <div className="text-yellow-500 mt-2 md:mt-0">
                  {"★".repeat(Math.round(r.rating || 0))}
                  <span className="text-gray-400">{"★".repeat(Math.max(0, 5 - Math.round(r.rating || 0)))}</span>
                </div>
                <div className="mt-2 md:mt-0 font-medium text-gray-900">{r.feeText || "2000+"}</div>
                <div className="mt-3 md:mt-0">
                  <Link
                    href={profileHref}
                    className="inline-block px-4 py-2 text-sm rounded-full border border-purple-600 text-purple-600 hover:bg-purple-50 transition"
                  >
                    Consultation
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
