"use client";

import React, { useMemo, useRef, useState, useEffect } from "react";
import Link from "next/link";
import { doctorDummyData } from "@/components/data/doctorDummyData";
import DoctorAppointmentModal from "../components/DoctorAppointmentModal";
import DoctorHeaderCard from "../components/doctor/DoctorHeaderCard";
import ConsultationForm from "../components/doctor/ConsultationForm";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { toSlug } from "@/utils/slug";

const fallbackDoctor = {
  name: "Dr. Ankit Sharma",
  experience: "12 Years Experience",
  qualification: "MBBS, MS (General Surgery)",
  contact: "+91 8196847089",
  city: "Jaipur",
  rating: "4.8",
  reviews: 120,
  awards: [
    "Dr. B.C. Roy Award",
    "Dr. B.C. Roy Award",
    "Dr. B.C. Roy Award",
    "Dr. B.C. Roy Award",
  ],
  clinicAddress:
    "Sanjeevani Surgical Care, 3rd Floor, Orchid Plaza, Tonk Road, Jaipur – 302018",
  topTreatments: [
    {
      title: "Piles Surgery",
      description:
        "Involves the surgical repair of a defect or weakness in the abdominal wall through open or laparoscopic techniques.",
      icon: "/surgery/piles/piles.png",
    },
    {
      title: "Kidney Stone Removal",
      description:
        "Involves the surgical repair of a defect or weakness in the abdominal wall through open or laparoscopic techniques.",
      icon: "/cards/p21.png",
    },
    {
      title: "Fistula Treatment",
      description:
        "Involves the surgical repair of a defect or weakness in the abdominal wall through open or laparoscopic techniques.",
      icon: "/fistula.png",
    },
  ],
};

const DoctorProfile = ({ doctor = fallbackDoctor }) => {
  const [activeTab, setActiveTab] = useState("about");
  const [showAppointment, setShowAppointment] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const scrollRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const resp = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/doctors`
        );

        if (!resp.ok) {
          throw new Error("Failed to fetch doctors");
        }

        const data = await resp.json();
        setDoctors(data?.data?.doctors || []);
        console.log("Fetched doctors:", data?.data?.doctors);
      } catch (error) {
        console.error("Error fetching doctors:", error);
        setError(error.message);
        setDoctors([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const tabs = [
    { id: "about", label: "About Doctor" },
    { id: "reviews", label: "Reviews" },
    { id: "videos", label: "Videos" },
  ];

  const reviews = Array.from({ length: 8 }, (_, i) => ({
    name: i % 2 ? "Amit Verma" : "Sheila Bennett",
    city: i % 2 ? "Jaipur" : "Mumbai",
    tags: ["Friendly", i % 3 ? "Short wait" : "Thorough"],
    rating: 4 + (i % 2),
    content:
      "Consultation was clear and helpful. Clinic staff is supportive and the process was smooth.",
  }));

  const ratingValue = Number(doctor?.rating || 0);
  const ratingDist = useMemo(() => {
    // simple synthetic distribution around overall rating
    const base = [0.6, 0.2, 0.1, 0.06, 0.04]; // 5->1 share
    const total = Math.max(doctor?.reviews || 0, 1);
    return base.map((p) => Math.round(p * total));
  }, [doctor?.reviews]);

  const similarDoctors = useMemo(() => {
    const spec = (doctor?.specialization || "").toLowerCase();
    return doctors
      .filter((d) => d?.name !== doctor?.name)
      .filter((d) => d?.city === doctor?.city)
      .filter((d) =>
        spec ? (d?.specialization || "").toLowerCase().includes(spec) : true
      )
      .slice(0, 8);
  }, [doctor]);

  const scrollByCard = (direction) => {
    const container = scrollRef.current;
    const cardWidth = 220;
    if (!container) return;

    const maxScrollLeft = container.scrollWidth - container.clientWidth;

    if (direction === "right") {
      if (container.scrollLeft + cardWidth >= maxScrollLeft) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        container.scrollBy({ left: cardWidth, behavior: "smooth" });
      }
    } else {
      if (container.scrollLeft - cardWidth <= 0) {
        container.scrollTo({ left: maxScrollLeft, behavior: "smooth" });
      } else {
        container.scrollBy({ left: -cardWidth, behavior: "smooth" });
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto flex-col">
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col  lg:flex-row  gap-6">
        <div className="flex-1  space-y-6 ">
          <DoctorHeaderCard doctor={doctor} />

          {/* Awards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {doctor?.awards?.map((award, index) => (
              <div
                key={index}
                className="bg-white border border-[#D2D2D2] rounded-md p-3 text-sm text-center"
              >
                <div className="flex justify-between items-center">
                  <img src="/icons/award.png" alt="award" />
                  <p className="text-500">{award}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-2 mt-2">
            {[
              "Highly Recommended",
              `${doctor?.rating || 0} rating`,
              `${doctor?.experience || ""}+ Years experience`,
              "Cashless accepted",
            ].map((b, i) => (
              <span
                key={i}
                className="text-xs bg-purple-50 text-brand-primary border border-brand-primary/30 px-3 py-1 rounded-full"
              >
                {b}
              </span>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mt-4 flex-wrap">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`border rounded-full px-6 py-1 text-sm transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-brand-primary text-white border-brand-primary shadow-sm"
                    : "text-gray-700 border-brand-primary hover:bg-brand-primary/5 hover:text-brand-primary"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}

          <div className="bg-white rounded-xl p-4 mt-4 space-y-4 w-full md:w-[650px] xl:w-[800px] md:flex-1">
            {activeTab === "about" && (
              <>
                <h2 className="text-[20px] font-semibold">About Doctor</h2>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit...
                </p>
              </>
            )}

            {activeTab === "reviews" && (
              <>
                <h2 className="text-[20px] font-semibold mb-2">Reviews</h2>
                {/* Rating summary */}
                <div className="flex items-start gap-6">
                  <div className="min-w-[100px] text-center bg-gray-50 rounded-md p-3">
                    <div className="text-3xl font-semibold text-brand-primary">
                      {ratingValue.toFixed(1)}
                    </div>
                    <div className="text-xs text-gray-500">out of 5</div>
                    <div className="text-[10px] text-gray-500 mt-1">
                      {doctor.reviews || 0} ratings
                    </div>
                  </div>
                  <div className="flex-1 space-y-1">
                    {[5, 4, 3, 2, 1].map((star, idx) => (
                      <div key={star} className="flex items-center gap-2">
                        <span className="text-xs w-4">{star}</span>
                        <div className="h-2 bg-gray-200 rounded w-full">
                          <div
                            className="h-2 bg-brand-primary rounded"
                            style={{
                              width: `${Math.min(
                                100,
                                ((ratingDist[5 - star] || 0) /
                                  Math.max(doctor.reviews || 1, 1)) *
                                  100
                              )}%`,
                            }}
                          />
                        </div>
                        <span className="text-[10px] text-gray-500 min-w-[24px] text-right">
                          {ratingDist[5 - star] || 0}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative w-full no-scrollbar">
                  <div
                    ref={scrollRef}
                    className="flex gap-3 overflow-x-auto no-scrollbar scroll-smooth px-1"
                  >
                    {reviews.map((review, index) => (
                      <div
                        key={index}
                        className="min-w-[200px] max-w-[200px] bg-white border border-gray-200 rounded-md p-4 text-sm flex-shrink-0 shadow-sm hover:shadow-md transition"
                      >
                        <div className="text-[12px] mb-2 text-yellow-600">
                          {"⭐".repeat(Math.round(review.rating || 4))}
                        </div>
                        <p className="text-gray-700 text-[13px] mb-3 leading-snug">
                          {review.content}
                        </p>
                        <div className="flex flex-wrap gap-1 mb-2">
                          {(review.tags || []).map((t, i) => (
                            <span
                              key={i}
                              className="text-[10px] px-2 py-0.5 bg-purple-100 text-[#8F6CB4] rounded-full"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-2 mt-auto">
                          <div className="w-8 h-8 bg-gray-300 rounded-full" />
                          <div>
                            <p className="font-semibold text-sm">
                              {review.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {review.city}
                            </p>
                          </div>
                        </div>
                        <button className="mt-2 text-[10px] text-gray-500 underline">
                          Report
                        </button>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => scrollByCard("left")}
                    className="absolute -left-4 top-1/2 transform -translate-y-1/2 z-10 p-1.5 bg-white border border-brand-primary rounded-full shadow"
                  >
                    <ChevronLeft size={20} className="text-brand-primary" />
                  </button>
                  <button
                    onClick={() => scrollByCard("right")}
                    className="absolute -right-4 top-1/2 transform -translate-y-1/2 z-10 p-1.5 bg-white border border-brand-primary rounded-full shadow"
                  >
                    <ChevronRight size={20} className="text-brand-primary" />
                  </button>
                </div>
              </>
            )}

            {activeTab === "videos" && (
              <>
                <h3 className="text-[20px] font-semibold mb-2">Videos</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-gray-200 h-[180px] rounded-md flex items-center justify-center text-sm">
                    Video Placeholder 1
                  </div>
                  <div className="bg-gray-200 h-[180px] rounded-md flex items-center justify-center text-sm">
                    Video Placeholder 2
                  </div>
                </div>
              </>
            )}
          </div>
          {/* Clinic Location */}
          <div className="rounded-3xl w-full md:w-[600px] mt-4 bg-white">
            <h3 className="text-[20px] font-semibold mb-2">Clinic Location</h3>
            <span className="inline-block bg-brand-primary mt-3 w-[119px] text-white h-[31px] text-xs px-3 py-2 text-center rounded-full mb-3">
              {doctor.city}
            </span>
            <div className="border flex flex-col sm:flex-row gap-4 p-4 rounded-md">
              <div className="w-full sm:w-[106px] h-[96px] bg-[#D9D9D9] rounded-[10px]"></div>
              <div className="flex flex-1 justify-between">
                <img
                  src="/icons/location.png"
                  className="h-[25px] w-[20px] mt-2 mr-2 md:hidden"
                />
                <div>
                  <p className="font-medium text-sm mt-1">Address</p>
                  <p className="text-sm mt-3">{doctor.clinicAddress}</p>
                </div>
              </div>
              <img
                src="/icons/location.png"
                className="h-[25px] w-[20px] hidden md:flex"
              />
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="w-full max-w-md mx-auto lg:w-[400px]">
          <ConsultationForm
            doctorName={doctor?.name}
            doctorId={doctor?._id}
            doctorSurgeries={doctor?.surgeries}
          />
        </div>
      </div>

      {/* Treatments */}
      <div className="mt-10 mb-7 px-4">
        <h2 className="text-[28px] md:text-[32px] font-semibold text-brand-accent">
          Specializations & Services
        </h2>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5 max-w-6xl mx-auto">
          {/* Conditions Treated */}
          <div className="relative bg-white rounded-2xl shadow-[0_6px_24px_rgba(0,0,0,0.06)] hover:shadow-lg border border-gray-100 p-5 md:p-6 overflow-hidden transition-transform hover:-translate-y-0.5">
            <div className="absolute left-0 top-0 h-full w-1.5 bg-brand-accent rounded-l-2xl" />
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-brand-accent/10 flex items-center justify-center">
                <span className="w-2 h-2 bg-brand-accent rounded-full block" />
              </div>
              <h3 className="text-[18px] md:text-[20px] font-semibold text-brand-accent">
                Conditions Treated
              </h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {(doctor.topTreatments || []).map((t, i) => (
                <span
                  key={i}
                  className="px-4 py-1.5 text-sm rounded-full border text-brand-accent bg-brand-accent/5 border-brand-accent/20 hover:bg-brand-accent/10 transition inline-flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-brand-accent rounded-full" />
                  {t.title}
                </span>
              ))}
            </div>
          </div>

          {/* Procedures Offered */}
          <div className="relative bg-white rounded-2xl shadow-[0_6px_24px_rgba(0,0,0,0.06)] hover:shadow-lg border border-gray-100 p-5 md:p-6 overflow-hidden transition-transform hover:-translate-y-0.5">
            <div className="absolute left-0 top-0 h-full w-1.5 bg-brand-accent rounded-l-2xl" />
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-brand-accent/10 flex items-center justify-center">
                <span className="w-2 h-2 bg-brand-accent rounded-full block" />
              </div>
              <h3 className="text-[18px] md:text-[20px] font-semibold text-brand-accent">
                Procedures Offered
              </h3>
            </div>
            <div className="space-y-2.5">
              {(doctor?.topTreatments || []).map((t, i) =>
                t?.description ? (
                  <div key={i} className="w-full">
                    <div className="w-full rounded-full px-4 py-3 text-sm text-gray-700 bg-brand-accent/5 border border-brand-accent/20 flex items-start gap-2">
                      <span className="mt-1 w-1.5 h-1.5 bg-brand-accent rounded-full shrink-0" />
                      <span className="pr-1">{t?.description}</span>
                    </div>
                  </div>
                ) : null
              )}
            </div>
          </div>
        </div>
      </div>
      {/* Procedures & Prices */}
      <div className="px-4 mt-6 max-w-4xl mx-auto">
        <h3 className="text-[20px] font-semibold mb-3">Procedures & Prices</h3>
        <div className="bg-white rounded-xl border">
          <div className="divide-y">
            {(doctor.topTreatments || []).map((t, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 hover:bg-gray-50 transition"
              >
                <div>
                  <div className="text-sm font-medium">{t.title}</div>
                  {t.description && (
                    <div className="text-xs text-gray-500">{t.description}</div>
                  )}
                  <div className="mt-1 text-[11px] text-gray-500">
                    EMI available · Cashless accepted
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-brand-primary">
                    Price on request
                  </div>
                  <button className="mt-2 text-xs border border-brand-primary text-brand-primary px-3 py-1 rounded-full hover:bg-brand-primary hover:text-white transition">
                    Get Quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery */}
      <div className="px-4 mt-6 max-w-5xl mx-auto">
        <h3 className="text-[20px] font-semibold mb-3">
          Clinic & Procedure Photos
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {(doctor?.topTreatments || []).slice(0, 8).map((t, i) => (
            <div
              key={i}
              className="relative bg-white border rounded-lg p-3 flex items-center justify-center"
            >
              <img
                src={t?.icon}
                alt={t?.title}
                className="h-16 w-16 object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Clinic Location */}
      <div className="px-4 mt-6 max-w-5xl mx-auto">
        <h3 className="text-[20px] font-semibold mb-3">Clinic Location</h3>
        <div className="bg-white rounded-xl border p-3">
          <div className="text-sm text-gray-700 mb-3">
            {doctor.clinicAddress}
          </div>
          <div className="aspect-video w-full overflow-hidden rounded-md">
            <iframe
              title="Clinic location map"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                doctor.clinicAddress || ""
              )}&output=embed`}
              allowFullScreen
            />
          </div>
        </div>
      </div>

      {/* FAQs */}
      <div className="mt-6 px-4 max-w-4xl mx-auto">
        <h3 className="text-[20px] font-semibold mb-3">
          Frequently Asked Questions
        </h3>
        <div className="space-y-3">
          {[
            {
              q: `What is the consultation fee for ${doctor?.name}?`,
              a: "First consultation is often discounted; final fee depends on procedure complexity.",
            },
            {
              q: "Does the clinic support cashless insurance?",
              a: "Yes, major insurers are supported. Please carry your policy details.",
            },
            {
              q: "Is teleconsultation available?",
              a: "Yes, you can request teleconsultation in the booking form.",
            },
          ].map((f, i) => (
            <details key={i} className="bg-white rounded-md border p-3">
              <summary className="cursor-pointer font-medium text-sm">
                {f.q}
              </summary>
              <p className="text-sm text-gray-600 mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>

      {/* Similar Doctors */}
      <div className="mt-10 px-4">
        <h3 className="text-[20px] font-semibold mb-3">
          Similar doctors in {doctor?.city}
        </h3>
        {similarDoctors.length === 0 ? (
          <p className="text-sm text-gray-500">No similar doctors found.</p>
        ) : (
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {similarDoctors.map((d) => (
              <Link
                key={d?.id}
                href={`/doctors/${toSlug(d?.name)}`}
                className="min-w-[240px] bg-white rounded-xl border p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-semibold text-sm">{d?.name}</div>
                    <div className="text-[11px] text-gray-500">
                      {d?.speciality}
                    </div>
                    <div className="text-[11px] text-gray-500">
                      {d?.experience}
                    </div>
                  </div>
                  <span className="text-xs font-medium text-brand-primary">
                    ⭐ {d?.rating}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                  {(d?.topTreatments || []).slice(0, 2).map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] px-2 py-0.5 rounded-full bg-brand-accent/10 text-brand-accent"
                    >
                      {t?.title}
                    </span>
                  ))}
                </div>
                <div className="mt-3 text-xs text-brand-primary underline">
                  View Profile
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Action Cards */}
      <div className="mt-20 mb-10 flex flex-col sm:flex-row items-center justify-center gap-6 z-10 px-4">
        {["Contact Doctor", "Book Appointment", "Visit"].map((action, i) => {
          const imgSrc =
            action === "Book Appointment"
              ? "/banners/bookappointment.png"
              : action === "Visit"
              ? "/icons/visit.png"
              : "/icons/contactdoctor.png";
          return (
            <div
              key={i}
              className="w-full max-w-[328px] h-[200px] bg-white border rounded-[18px] flex flex-col justify-center items-center shadow-md hover:shadow-lg transition hover:-translate-y-0.5"
            >
              <img src={imgSrc} className="w-[82px] h-[82px]" />
              <button
                type="button"
                onClick={() => {
                  if (action === "Book Appointment") setShowAppointment(true);
                }}
                className="text-sm w-[192px] h-[40px] text-brand-primary border border-brand-primary rounded-[23px] mt-3 hover:bg-brand-primary hover:text-white transition"
              >
                {action}
              </button>
            </div>
          );
        })}
      </div>
      {showAppointment && (
        <DoctorAppointmentModal
          doctor={doctor}
          onClose={() => setShowAppointment(false)}
        />
      )}
    </div>
  );
};

export default DoctorProfile;
