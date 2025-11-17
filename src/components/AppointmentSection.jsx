"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import AppointmentForm from "./ui/AppointmentForm";

export default function AppointmentSection() {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctorDiseases, setSelectedDoctorDiseases] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resp = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/doctors`
        );
        const data = await resp.json();
        setDoctors(data?.data?.doctors);
        console.log("Fetched doctors:", data?.data?.doctors);
      } catch (error) {
        console.error("Error fetching doctors:", error);
      }
    };

    fetchData();
  }, []);

  const topCities = ["Jaipur", "Mumbai", "Bangalore", "Delhi"];

  return (
    <section className="w-full px-4 sm:px-6 lg:px-10 py-16 bg-[#F7F2FC]">
      <div className="max-w-full mx-auto flex flex-col lg:flex-row items-center justify-between gap-7">
        {/* Left Side */}
        <div className="w-full flex flex-col items-center lg:items-start lg:w-1/2">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 lg:text-left">
            Every symptom is crucial, <br /> and we understand that.
          </h2>
          <p className="text-black-700 mb-8 text-[15px] font-semibold leading-relaxed lg:text-left">
            Your symptoms matter. Find the right doctors, treatments, <br /> and
            answers — all in one place.
          </p>

          <div className="flex justify-center lg:justify-center gap-4 flex-wrap">
            {/* Card 1 */}
            <div className="bg-[#00AE3B] h-[192px] w-[147px] text-white rounded-xl p-5 text-center shadow-md">
              <p className="text-[14px]  mb-9">500+ Doctors</p>
              <Image
                src="/cards/p1.png"
                width={250}
                height={350}
                alt="Doctors"
              />
            </div>

            {/* Card 2 */}
            <div className="bg-yellow-500 h-[192px] w-[147px] text-white rounded-xl p-5 text-center shadow-md">
              <p className="text-[14px]  mb-9">50+ Specialists</p>
              <Image
                src="/cards/p21.png"
                width={250}
                height={350}
                alt="Specialists"
              />
            </div>

            <div className="relative bg-indigo-700 h-[192px] w-[147px] text-white rounded-xl text-center shadow-md overflow-hidden">
              <div className="p-5">
                <p className="text-[14px] mb-2">30+ Cities</p>
              </div>
              <Image
                src="/cards/p3.png"
                className="absolute bottom-0 left-0 w-full h-auto"
                width={250}
                height={350}
                alt="Cities"
              />
            </div>
          </div>
        </div>

        {/* Right Side Form */}
        <div className="w-full lg:w-1/2 mt-10 lg:ml-[159px] lg:mt-0 flex justify-center">
          <AppointmentForm doctors={doctors} topCities={topCities} />
        </div>
      </div>
    </section>
  );
}
