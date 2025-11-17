import Link from "next/link";
import {
  specialtiesData,
  findSpecialtyBySlug,
} from "@/components/data/specialtiesData";
import { getCityAsset } from "@/constants/cityAssets";
import { withCity } from "@/utils/cityText";

export const dynamic = "force-static";

export async function generateMetadata({ params }) {
  const { slug, city } = await params;

  // Get city data
  const cityData = getCityAsset(city);

  // Find specialty by slug
  const specialty = findSpecialtyBySlug(slug);

  // If no specialty found, return default metadata
  if (!specialty) {
    return {
      title: "Specialty Not Found | Saaro Health",
      description: "The specialty you are looking for does not exist.",
    };
  }

  // Localize specialty data with city
  const localized = withCity(specialty, cityData.name);

  // Page title
  const displayTitle = (localized.title || "").includes(cityData.name)
    ? localized.title
    : `${localized.title} in ${cityData.name}`;

  return {
    title: `${displayTitle} | Saaro Health`,
    description:
      localized.short || `Find the best ${localized.title} in ${cityData.name}`,
  };
}

export default async function SpecialtyPage({ params }) {
  const { slug, city } = await params;

  // Get city data
  const cityData = getCityAsset(city);

  // Find specialty by slug
  const specialty = findSpecialtyBySlug(slug);

  // If no specialty found, return not found
  if (!specialty) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Specialty Not Found</h1>
          <p className="mb-4">
            The specialty you're looking for doesn't exist.
          </p>
          <Link href="/specialties" className="text-purple-600 hover:underline">
            Browse all specialties
          </Link>
        </div>
      </div>
    );
  }

  // Localize specialty data with city
  const localized = withCity(specialty, cityData.name);

  // Page title
  const displayTitle = (localized.title || "").includes(cityData.name)
    ? localized.title
    : `${localized.title} in ${cityData.name}`;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section
        className="relative min-h-[400px] flex items-center justify-center text-white"
        style={{
          backgroundImage: `url(${cityData.hero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            {displayTitle}
          </h1>
          <p className="text-xl mb-8">
            {localized.short ||
              `Find trusted ${localized.title} in ${cityData.name}`}
          </p>
          <Link
            href={`/doctors/${localized.title}/${city}`}
            className="inline-block bg-[#8F6CB4] text-white py-3 px-6 rounded-full text-lg font-medium hover:bg-[#7a5aa0] transition"
          >
            Find Doctors
          </Link>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            About {localized.title}
          </h2>
          <p className="text-gray-600 mb-6">
            {localized.description ||
              `A ${localized.title} specializes in diagnosing and treating conditions related to their field of expertise. They provide comprehensive care and work with patients to develop treatment plans tailored to their specific needs.`}
          </p>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                When to see a {localized.title}
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span className="text-gray-600">
                    For routine check-ups and preventive care
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span className="text-gray-600">
                    When experiencing symptoms related to their specialty
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span className="text-gray-600">
                    For ongoing management of chronic conditions
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span className="text-gray-600">
                    For second opinions on diagnoses or treatment plans
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                What to expect
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  <span className="text-gray-600">
                    Comprehensive evaluation of your condition
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  <span className="text-gray-600">
                    Personalized treatment recommendations
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  <span className="text-gray-600">
                    Clear explanations of procedures and options
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  <span className="text-gray-600">
                    Ongoing support throughout your care journey
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href={`/doctors/city/${city}?treatment=${encodeURIComponent(
                localized.title
              )}`}
              className="inline-block bg-[#8F6CB4] text-white py-3 px-8 rounded-full text-lg font-medium hover:bg-[#7a5aa0] transition"
            >
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export async function generateStaticParams() {
  // Define cities we want to generate pages for
  const cities = [
    "delhi",
    "mumbai",
    "bangalore",
    "jaipur",
    "ahmedabad",
    "chennai",
    "kolkata",
    "hyderabad",
  ];

  // Generate paths for all combinations
  const paths = [];

  specialtiesData.forEach((specialty) => {
    cities.forEach((city) => {
      paths.push({
        slug: specialty.slug,
        city: city,
      });
    });
  });

  return paths;
}
