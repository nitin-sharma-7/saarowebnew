import Link from "next/link";
import { findSpecialtyBySlug, specialtiesData } from "@/components/data/specialtiesData";
import { getCityAsset } from "@/constants/cityAssets";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const specialty = findSpecialtyBySlug(slug);
  
  return {
    title: `${specialty?.title || 'Specialty'} | Saaro Health`,
    description: specialty?.short || `Find the best ${specialty?.title} specialists`,
  };
}

export default async function SpecialtyBySlugPage({ params }) {
  const { slug } = await params;
  
  // Default cities to show
  const defaultCities = ['delhi', 'mumbai', 'bangalore', 'jaipur', 'ahmedabad', 'chennai', 'kolkata', 'hyderabad'];
  
  // Load specialty data
  const specialty = findSpecialtyBySlug(slug);
  
  // If no specialty found, return not found
  if (!specialty && slug) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Specialty Not Found</h1>
          <p className="mb-4">The specialty you're looking for doesn't exist.</p>
          <Link href="/specialties" className="text-purple-600 hover:underline">
            Browse all specialties
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative min-h-[300px] flex items-center justify-center text-white bg-gradient-to-r from-purple-600 to-indigo-700">
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{specialty?.title || 'Medical Specialty'}</h1>
          <p className="text-xl mb-8">{specialty?.short || `Find trusted ${specialty?.title} specialists in your city`}</p>
        </div>
      </section>
      
      {/* Cities Grid */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-12 text-gray-800">Choose Your City</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {defaultCities.map((citySlug, index) => {
            const cityData = getCityAsset(citySlug);
            return (
              <Link 
                key={index}
                href={`/specialties/${slug}/${citySlug}`}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300 border border-gray-100 text-center"
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{cityData.name}</h3>
                <p className="text-gray-600 text-sm">Find {specialty?.title} specialists</p>
              </Link>
            );
          })}
        </div>
        
        <div className="mt-12 text-center">
          <Link 
            href="/specialties"
            className="inline-block text-purple-600 hover:underline"
          >
            ← Back to all specialties
          </Link>
        </div>
      </section>
    </div>
  );
}

export async function generateStaticParams() {
  // Generate paths for all specialties
  const paths = specialtiesData.map((specialty) => ({
    slug: specialty.slug
  }));

  return paths;
}