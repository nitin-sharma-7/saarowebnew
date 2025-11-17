"use client";
import Link from "next/link";
import { toSlug } from "@/utils/slug";
import React, { useEffect, useState } from "react";

export default function DoctorsBySpecialityAndCity({ params }) {
  const { speciality, city } = React.use(params);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const resp = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/doctors`
        );
        const data = await resp.json();
        console.log("Fetched doctors:", data.data.doctors);
        setDoctors(data.data.doctors || []);
      } catch (error) {
        console.error("Error fetching doctors:", error);
        setDoctors([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [city, speciality]);

  if (!speciality || !city) {
    return <div className="p-4">Loading...</div>;
  }

  if (loading) {
    return <div className="p-4">Loading doctors...</div>;
  }

  // Decode and process parameters
  const decodedSpeciality = decodeURIComponent(speciality).replace(/-/g, " ");
  console.log("decodedSpeciality:", decodedSpeciality);
  const decodedCity = decodeURIComponent(city).replace(/-/g, " ");
  console.log("decodedCity:", decodedCity);

  // Filter doctors by speciality & city
  const filteredDoctors = doctors.filter((doc) => {
    const specialityMatch =
      doc.specialization?.toLowerCase() === decodedSpeciality.toLowerCase();
    const cityMatch = doc.city?.toLowerCase() === decodedCity.toLowerCase();
    return specialityMatch && cityMatch;
  });
  console.log("Filtered Doctors:", filteredDoctors);

  if (filteredDoctors.length === 0) {
    // Find doctors with the specialty in other cities
    const doctorsWithSpecialtyInOtherCities = doctors.filter(
      (doc) =>
        doc?.specialization?.toLowerCase() === decodedSpeciality.toLowerCase()
    );
    console.log(
      "doctorsWithSpecialtyInOtherCities:",
      doctorsWithSpecialtyInOtherCities
    );

    // Find doctors in the requested city with other specialties
    const doctorsInCityWithOtherSpecialties = doctors.filter(
      (doc) => doc?.city?.toLowerCase() === decodedCity.toLowerCase()
    );
    console.log(
      "doctorsInCityWithOtherSpecialties:",
      doctorsInCityWithOtherSpecialties
    );

    return (
      <div className="container mx-auto p-6">
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            No doctors found
          </h2>
          <p className="text-gray-600">
            Couldn't find any {decodedSpeciality} doctors in {decodedCity}.
          </p>
        </div>

        {/* Show doctors with this specialty in other cities */}
        {doctorsWithSpecialtyInOtherCities.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4">
              Doctors with this specialty in other cities:
            </h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {doctorsWithSpecialtyInOtherCities.slice(0, 4).map((doc) => {
                const docCitySlug = toSlug(doc.city);
                const specialtySlug = toSlug(doc.specialization);
                return (
                  <Link
                    key={doc._id}
                    href={`/doctors/${specialtySlug}/${docCitySlug}`}
                    className="block p-4 border rounded-lg hover:shadow-lg transition-shadow"
                  >
                    <h4 className="font-semibold text-lg">{doc.name}</h4>
                    <p className="text-gray-600">{doc.city}</p>
                    <p className="text-blue-600">{doc.specialization}</p>
                  </Link>
                );
              })}
            </div>
            {doctorsWithSpecialtyInOtherCities.length > 4 && (
              <p className="mt-4 text-gray-600">
                + {doctorsWithSpecialtyInOtherCities.length - 4} more doctors in
                other cities
              </p>
            )}
          </div>
        )}

        {/* Show doctors in this city with other specialties */}
        {doctorsInCityWithOtherSpecialties.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4">
              Other doctors in {decodedCity}:
            </h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {doctorsInCityWithOtherSpecialties.slice(0, 4).map((doc) => {
                const specialtySlug = toSlug(doc.specialization);
                const citySlug = toSlug(doc.city);
                return (
                  <Link
                    key={doc._id}
                    href={`/doctors/${specialtySlug}/${citySlug}`}
                    className="block p-4 border rounded-lg hover:shadow-lg transition-shadow"
                  >
                    <h4 className="font-semibold text-lg">{doc.name}</h4>
                    <p className="text-blue-600">{doc.specialization}</p>
                    <p className="text-gray-600">{doc.city}</p>
                  </Link>
                );
              })}
            </div>
            {doctorsInCityWithOtherSpecialties.length > 4 && (
              <p className="mt-4 text-gray-600">
                + {doctorsInCityWithOtherSpecialties.length - 4} more doctors in
                this city
              </p>
            )}
          </div>
        )}

        {doctorsWithSpecialtyInOtherCities.length === 0 &&
          doctorsInCityWithOtherSpecialties.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-600 mb-4">
                No doctors found matching your criteria.
              </p>
              <Link
                href="/doctors"
                className="text-blue-600 hover:underline font-semibold"
              >
                Browse all doctors
              </Link>
            </div>
          )}
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 capitalize">
        {decodedSpeciality} Doctors in {decodedCity}
      </h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredDoctors.map((doc) => {
          return (
            <Link
              key={doc._id}
              href={`/doctor/${doc._id}`}
              className="block border rounded-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start gap-4">
                {doc.avatar && (
                  <img
                    src={doc.avatar}
                    alt={doc.name}
                    className="w-20 h-20 rounded-full object-cover"
                  />
                )}
                <div className="flex-1">
                  <h2 className="text-xl font-semibold mb-2">{doc.name}</h2>
                  <p className="text-gray-600 text-sm mb-1">
                    {doc.qualification}
                  </p>
                  <p className="text-gray-600 text-sm mb-1">
                    {doc.experience} years experience
                  </p>
                  <p className="text-gray-600 text-sm mb-1">{doc.city}</p>
                  <p className="text-blue-600 font-medium">
                    {doc.specialization}
                  </p>
                  {doc.rating && (
                    <div className="mt-2 flex items-center gap-1">
                      <span className="text-yellow-500">★</span>
                      <span className="font-semibold">{doc.rating}</span>
                    </div>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
