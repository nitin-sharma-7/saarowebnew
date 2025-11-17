import Link from "next/link";
import { specialtiesData } from "@/components/data/specialtiesData";

export const metadata = {
  title: "Medical Specialties | Saaro Health",
  description: "Browse all medical specialties available on Saaro Health. Find the right specialist for your healthcare needs.",
};

export default function SpecialtiesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative min-h-[300px] flex items-center justify-center text-white bg-gradient-to-r from-purple-600 to-indigo-700">
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Medical Specialties</h1>
          <p className="text-xl mb-8">Find the right specialist for your healthcare needs</p>
        </div>
      </section>
      
      {/* Specialties Grid */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {specialtiesData.map((specialty, index) => (
            <Link 
              key={index}
              href={`/specialties/${specialty.slug}`}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300 border border-gray-100"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{specialty.title}</h3>
              <p className="text-gray-600 text-sm">{specialty.short.substring(0, 100)}...</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}