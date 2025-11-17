"use client";
import AppointmentForm from "../../../components/ui/AppointmentForm";
import ClarityBanner from "@/components/surgery/ClarityBanner";
import { surgeryData } from "@/components/data/surgeryData";
import { faqData } from "@/components/data/faqData";
import { doctorComparison } from "@/components/data/doctorComparison";
import { getCityAsset } from "@/constants/cityAssets";
import { withCity } from "@/utils/cityText";
import dynamic from "next/dynamic";
import { useEffect, useState, useMemo, use } from "react";
import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";
import { IoFilter, IoSwapVertical } from "react-icons/io5";
import Link from "next/link";
import { useSearchParams, useRouter, usePathname } from "next/navigation";

// Defer heavy sections to improve route responsiveness
const DoctorsSection = dynamic(
  () => import("../../../components/DoctorsSection"),
  {
    ssr: false,
    loading: () => (
      <div className="px-4 md:px-20 py-8 text-sm text-gray-600">
        Loading doctors…
      </div>
    ),
  }
);
const SurgeryBenefits = dynamic(() => import("@/components/SurgeryBenefits"), {
  loading: () => (
    <div className="px-4 md:px-20 py-8 text-sm text-gray-600">
      Loading benefits…
    </div>
  ),
});
const SurgeryOverview = dynamic(
  () => import("@/components/surgery/SurgeryOverview"),
  {
    loading: () => (
      <div className="px-4 md:px-20 py-8 text-sm text-gray-600">
        Loading overview…
      </div>
    ),
  }
);
const BeforeAfterSlider = dynamic(() =>
  import("@/components/surgery/BeforeAfterSlider")
);
const RecoveryTimeline = dynamic(() =>
  import("@/components/surgery/RecoveryTimeline")
);
const AnatomyVisualization = dynamic(() =>
  import("@/components/surgery/AnatomyVisualization")
);
const FAQSection = dynamic(() => import("@/components/ui/FAQ"));

// Defer components that are not critical for initial render
const DoctorsComparisonTable = dynamic(() =>
  import("@/components/surgery/DoctorsComparisonTable")
);
const HospitalPartners = dynamic(() => import("@/components/HospitalPartners"));
const TestimonialsSection = dynamic(() =>
  import("@/components/TestimonialSection")
);

function FiltersAndSortControls({
  selectedFilter,
  selectedSort,
  onFilterChange,
  onSortChange,
}) {
  return (
    <div className="flex flex-row flex-wrap items-center gap-2">
      {/* Filters pill button with invisible native select overlay */}
      <div className="relative">
        <div className="flex items-center gap-2 rounded-full px-3 py-2 text-sm bg-white/90 sm:bg-white text-gray-800 border border-white/30 sm:border-gray-300 shadow-sm sm:shadow-none backdrop-blur-sm sm:backdrop-blur-0">
          <IoFilter className="text-gray-700" />
          <span className="whitespace-nowrap">Filters</span>
        </div>
        <select
          value={selectedFilter}
          onChange={(e) => onFilterChange(e.target.value)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer focus:outline-none"
        >
          <option value="all">All</option>
          <option value="cashless">Cashless Available</option>
          <option value="male">Male Doctor</option>
          <option value="female">Female Doctor</option>
          <option value="nearby">Nearby Clinics</option>
        </select>
      </div>

      {/* Sort pill button with invisible native select overlay */}
      <div className="relative">
        <div className="flex items-center gap-2 rounded-full px-3 py-2 text-sm bg-white/90 sm:bg-white text-gray-800 border border-white/30 sm:border-gray-300 shadow-sm sm:shadow-none backdrop-blur-sm sm:backdrop-blur-0">
          <IoSwapVertical className="text-gray-700" />
          <span className="whitespace-nowrap">Sort by</span>
        </div>
        <select
          value={selectedSort}
          onChange={(e) => onSortChange(e.target.value)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer focus:outline-none"
        >
          <option value="relevance">Relevance</option>
          <option value="experience_desc">Experience (High to Low)</option>
          <option value="rating_desc">Rating (High to Low)</option>
          <option value="fees_asc">Fees (Low to High)</option>
          <option value="fees_desc">Fees (High to Low)</option>
        </select>
      </div>
    </div>
  );
}

// Make the component async to properly await params
export default function SurgeryPage({ params, searchParams }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParamsObj = useSearchParams();
  const doctorSurgery = pathname.split("/")[1].split("-")[0];
  const city = pathname.split("/")[2];

  const topCities = ["Jaipur", "Mumbai", "Bangalore", "Delhi"];
  // Initialize from router.query so server and client first render match
  const [citySlug, setCitySlug] = useState("jaipur");
  const [treatmentQuery, setTreatmentQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedSort, setSelectedSort] = useState("relevance");
  const [doctors, setDoctors] = useState([]);

  // Properly await params using React.use() hook for client components
  const awaitedParams = use(params);
  const { slug } = awaitedParams || {};

  // Get search params
  useEffect(() => {
    const filter = searchParamsObj?.get("filter") || "all";
    const sort = searchParamsObj?.get("sort") || "relevance";

    const fetchData = async () => {
      try {
        const resp = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/doctors`
        );
        const data = await resp.json();
        let doctorData = data?.data?.doctors?.filter(
          (doc) =>
            doc.surgeries.includes(doctorSurgery) &&
            doc.city.toLowerCase() === (city || "jaipur").toLowerCase()
        );
        setDoctors(doctorData);
        console.log("Fetched doctors:", doctorData);
      } catch (error) {
        console.error("Error fetching doctors:", error);
      }
    };

    fetchData();

    setCitySlug(city || "jaipur");
    setSelectedFilter(filter);
    setSelectedSort(sort);
  }, [searchParamsObj, city]);

  // Find surgery by slug
  const surgery = surgeryData.find((s) => s.slug === slug);

  if (!surgery) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Surgery Not Found</h1>
          <p className="mb-4">The surgery you're looking for doesn't exist.</p>
          <Link href="/surgery" className="text-purple-600 hover:underline">
            Browse all surgeries
          </Link>
        </div>
      </div>
    );
  }

  const cityData = getCityAsset(citySlug);
  const localized = withCity(surgery, cityData.name);
  const displayTitle = (localized.title || "").includes(cityData.name)
    ? localized.title
    : `${localized.title} in ${cityData.name}`;

  // Fallbacks to ensure consistent sections across all surgeries
  const defaultRecoveryStages = [
    {
      title: "First 24 Hours",
      description: "Restrict activity, manage pain with prescribed medication",
      duration: "Day 1",
    },
    {
      title: "First Week",
      description: "Light walking encouraged, avoid lifting",
      duration: "Days 2-7",
    },
    {
      title: "Full Recovery",
      description: "Gradual return to normal activities",
      duration: "2-6 weeks",
    },
  ];
  const recoveryStages =
    localized.recoveryStages && localized.recoveryStages.length
      ? localized.recoveryStages
      : defaultRecoveryStages;

  // Pick best-available images for Treatment Results if before/after missing
  const beforeImg =
    localized.beforeImage ||
    localized.infoImage ||
    localized.conditionImage ||
    localized.normalImage ||
    "/logo.png";
  const afterImg =
    localized.afterImage ||
    localized.conditionImage ||
    localized.infoImage ||
    localized.normalImage ||
    "/logo.png";

  // JSON-LD: MedicalProcedure and Breadcrumbs
  const jsonLd = useMemo(() => {
    const base = "https://www.saaro.health";
    const procedure = {
      "@context": "https://schema.org",
      "@type": "MedicalProcedure",
      name: localized.conditionTitle || localized.title,
      description: localized.description,
      areaServed: {
        "@type": "City",
        name: cityData.name,
      },
      medicalSpecialty: localized.key,
      url: `${base}/${slug}/${citySlug}`,
    };
    const breadcrumbs = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: base },
        {
          "@type": "ListItem",
          position: 2,
          name: "Surgeries",
          item: `${base}/surgery`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: localized.title,
          item: `${base}/${slug}/${citySlug}`,
        },
      ],
    };
    return { procedure, breadcrumbs };
  }, [localized, cityData?.name, slug, citySlug]);

  const updateQuery = (patch) => {
    const newParams = new URLSearchParams(searchParamsObj);

    Object.keys(patch).forEach((key) => {
      const val = patch[key];
      if (key === "filter" && val === "all") {
        newParams.delete("filter");
      } else if (key === "sort" && val === "relevance") {
        newParams.delete("sort");
      } else {
        newParams.set(key, val);
      }
    });

    router.push(`${pathname}?${newParams.toString()}`);
  };

  const updateCityInPlace = ({ city: nextCity, treatment }) => {
    // For the new URL structure, we need to navigate to a new page instead of updating in place
    router.push(`/${slug}/${nextCity}`);
  };

  return (
    <main id="main" role="main">
      {/* Hero Section */}
      <section
        className="relative min-h-[calc(100vh+64px)] sm:min-h-[calc(100vh+72px)] -mt-[64px] sm:-mt-[72px] pt-0 pb-16 px-0 md:px-0 flex flex-col text-white"
        style={{
          backgroundImage: `url(${cityData.hero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Contrast overlay for readability over hero image */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/20"
          aria-hidden="true"
        ></div>
        <div className="pt-[64px] sm:pt-[72px] px-4 md:px-20">
          {/* Breadcrumb and Controls */}
          <div className="text-sm text-gray-200 mb-6 relative z-10">
            <div className="inline-flex flex-col sm:flex-row gap-2 p-2 rounded-xl bg-black/20 backdrop-blur-sm border border-white/10">
              {/* Filters dropdown */}
              <FiltersAndSortControls
                selectedFilter={selectedFilter}
                selectedSort={selectedSort}
                onFilterChange={(value) => updateQuery({ filter: value })}
                onSortChange={(value) => updateQuery({ sort: value })}
              />
            </div>
          </div>
        </div>

        {/* Content Layout */}
        <div className="px-4 md:px-20 flex-1 flex flex-col items-center lg:flex-row justify-between gap-12 relative z-10">
          {/* Left Text Content */}
          <div className="flex-1">
            <h1 className="text-[22px] sm:text-2xl md:text-3xl font-semibold mb-3 sm:mb-4 text-white leading-snug">
              {displayTitle}
            </h1>
            <p className="text-sm md:text-base text-white/90 mb-5 sm:mb-6 max-w-lg leading-relaxed">
              {localized.description}
            </p>
            {/* Trust Row */}
            <ul className="mb-5 sm:mb-6 flex flex-wrap gap-2.5 sm:gap-3 text-[12px] sm:text-[13px] text-white">
              <li className="flex items-center gap-2 bg-black/25 rounded-full px-3 py-1">
                <FaCheckCircle className="text-green-400" /> Free consultation
              </li>
              <li className="flex items-center gap-2 bg-black/25 rounded-full px-3 py-1">
                <FaCheckCircle className="text-green-400" /> Zero-cost EMI
              </li>
              <li className="flex items-center gap-2 bg-black/25 rounded-full px-3 py-1">
                <FaCheckCircle className="text-green-400" /> Insurance support
              </li>
              <li className="flex items-center gap-2 bg-black/25 rounded-full px-3 py-1">
                <FaCheckCircle className="text-green-400" /> USFDA-approved
              </li>
            </ul>
            <div className="flex gap-3 w-full sm:w-auto flex-col sm:flex-row">
              <a
                href={`tel:${localized.phone}`}
                className="inline-block bg-[#8F6CB4] text-white py-3 px-5 rounded-full text-sm font-medium text-center w-full sm:w-auto"
              >
                Call us: {localized.phone}
              </a>
              <Link
                href={`/doctors/${localized.key}/${citySlug}`}
                prefetch
                className="inline-block border border-[#8F6CB4] text-[#8F6CB4] hover:bg-[#8F6CB4] hover:text-white py-3 px-5 rounded-full text-sm font-medium text-center w-full sm:w-auto"
                aria-label={`View more doctors for ${localized.title} in ${cityData.name}`}
              >
                View more doctors
              </Link>
            </div>
          </div>

          {/* Right Appointment Form Card */}
          <AppointmentForm
            doctors={doctors}
            surgeryName={doctorSurgery}
            topCities={topCities}
            initialCity={cityData.name}
            onCityNavigate={updateCityInPlace}
          />
        </div>
      </section>

      {/* Benefit Cards Section */}
      <section className="bg-white py-10 px-4 md:px-20">
        <div className="flex flex-wrap justify-center gap-2">
          {surgery.benefits.map((card, index) => (
            <div
              key={index}
              className={`flex items-center justify-center h-[60px] w-full sm:w-[48%] md:w-[45%] lg:w-[220px] xl:w-[230px] rounded-md text-white font-semibold text-sm px-4 ${card.color}`}
            >
              <Image
                src={card.img}
                alt={card.text}
                width={16}
                height={16}
                className="mr-3"
                sizes="16px"
              />
              {card.text}
            </div>
          ))}
        </div>
      </section>

      <div id="doctors-list">
        <DoctorsSection
          doctorData={doctors}
          surgeryKey={localized.key}
          surgeryName={doctorSurgery}
          defaultCity={cityData.name}
          urlFilter={selectedFilter}
          urlSort={selectedSort}
        />
      </div>

      <SurgeryBenefits benefits={localized.benefitsList} />

      {/* Overview Section */}
      <SurgeryOverview surgery={localized} />

      {/* Treatment Results */}
      <section className="px-4 md:px-20 py-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-5 sm:mb-6 text-center">
          Treatment Results
        </h2>
        <BeforeAfterSlider
          beforeImage={beforeImg}
          afterImage={afterImg}
          altText={localized.title}
        />
      </section>

      {/* 3D Anatomy Visualization */}
      <AnatomyVisualization surgeryKey={surgery.key} />

      {/* Recovery Timeline */}
      <RecoveryTimeline stages={recoveryStages} />

      {/* Clarity CTA banner */}
      <ClarityBanner
        phone={localized.phone}
        illustrationSrc="/banners/caller.png"
      />

      {/* Doctors comparison table */}
      <DoctorsComparisonTable
        title={`Comparative list for ${
          localized.conditionTitle || localized.title
        } Doctors in ${cityData.name}`}
        rows={doctorComparison[localized.key]?.rows || []}
      />
      {/* Shortlist & quick compare removed as per requirement */}
      {/* Partners and Testimonials for brand consistency */}
      <section className="px-4 md:px-20 py-10">
        <HospitalPartners />
      </section>
      <section className="px-0 md:px-20 py-10">
        <TestimonialsSection />
      </section>
      <FAQSection
        title={`FAQs Around ${localized.title} Treatment`}
        faqs={
          faqData[localized.key] ||
          faqData[
            typeof localized.key === "string" ? localized.key.toLowerCase() : ""
          ] ||
          faqData.default ||
          []
        }
      />

      {/* Floating Mobile CTAs */}
      <div
        className="sm:hidden fixed right-4 flex flex-col gap-3 z-50"
        style={{ bottom: "calc(env(safe-area-inset-bottom) + 1rem)" }}
      >
        <a
          href={(function () {
            const digits = (localized.phone || "").replace(/\D/g, "");
            const withCountry = digits.startsWith("91")
              ? digits
              : `91${digits}`;
            return `https://wa.me/${withCountry}`;
          })()}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white rounded-full px-4 py-2 shadow-lg text-sm"
        >
          WhatsApp
        </a>
        <a
          href={`tel:${localized.phone}`}
          className="bg-[#8F6CB4] text-white rounded-full px-4 py-2 shadow-lg text-sm"
        >
          Call Now
        </a>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd.procedure) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd.breadcrumbs) }}
      />
    </main>
  );
}
