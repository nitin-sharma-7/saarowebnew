"use client";

import { Suspense, useState } from "react";
import dynamic from "next/dynamic";
import HeroSection from "../components/HeroSection";
import AppointmentModal from "@/components/AppointmentModal";

// Lazy-load below-the-fold sections
const AppointmentSection = dynamic(
  () => import("@/components/AppointmentSection"),
  {
    ssr: false, // modal-dependent or heavy component
  }
);
const DoctorCategories = dynamic(() => import("@/components/DoctorCategories"));
const TopSurgeries = dynamic(() => import("@/components/TopSurgeries"));
const StepsSection = dynamic(() => import("@/components/StepsSection"));
const HospitalPartners = dynamic(() => import("@/components/HospitalPartners"));
const TestimonialsSection = dynamic(() =>
  import("@/components/TestimonialSection")
);
const HealthcareSection = dynamic(() =>
  import("@/components/HealthCareSection")
);

function HomeContent({ isModalOpen, handleCloseModal, handleOpenModal }) {
  return (
    <main id="main" role="main">
      {/* Appointment Modal */}
      {isModalOpen && <AppointmentModal onClose={handleCloseModal} />}

      {/* Hero Section */}
      <HeroSection onBookClick={handleOpenModal} />

      {/* Below-the-fold Sections */}
      <AppointmentSection />
      <DoctorCategories />
      <TopSurgeries />
      <StepsSection />
      <HospitalPartners />
      <TestimonialsSection />
      <HealthcareSection />
    </main>
  );
}

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <Suspense fallback={<div className="min-h-screen">Loading...</div>}>
      <HomeContent
        isModalOpen={isModalOpen}
        handleCloseModal={handleCloseModal}
        handleOpenModal={handleOpenModal}
      />
    </Suspense>
  );
}
