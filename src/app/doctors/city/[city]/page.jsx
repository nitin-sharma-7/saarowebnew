"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { toSlug } from "@/utils/slug";
import { ROUTES } from "@/constants/routes";

export default function DoctorsByCity({ params }) {
  const { city } = React.use(params);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  if (!city) {
    return <div className="p-6">Loading...</div>;
  }

  if (loading) {
    return <div className="p-6 text-center">Loading doctors...</div>;
  }

  if (error) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-600">Error: {error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    );
  }

  // Properly decode and normalize city parameter
  const decodedCity = decodeURIComponent(city)
    .replace(/-/g, " ")
    .toLowerCase()
    .trim();

  // Filter doctors by city using slug comparison
  const filteredDoctors = doctors.filter((doc) => {
    if (!doc.city) return false;

    const docCitySlug = toSlug(doc.city).toLowerCase();
    const paramCitySlug = city.toLowerCase();

    return docCitySlug === paramCitySlug;
  });

  console.log("Decoded City:", decodedCity);
  console.log("Filtered Doctors:", filteredDoctors);

  if (filteredDoctors.length === 0) {
    // Group all doctors by specialty to show alternatives
    const specialties = {};

    doctors.forEach((doc) => {
      if (!doc.specialization) return;

      const specSlug = toSlug(doc.specialization);
      if (!specialties[specSlug]) {
        specialties[specSlug] = {
          name: doc.specialization,
          doctors: [],
        };
      }
      specialties[specSlug].doctors.push(doc);
    });

    // Sort specialties by number of doctors (descending)
    const sortedSpecialties = Object.entries(specialties).sort(
      (a, b) => b[1].doctors.length - a[1].doctors.length
    );

    return (
      <div className="max-w-5xl mx-auto p-6">
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
          <h1 className="text-xl font-semibold mb-2">No doctors found</h1>
          <p className="text-gray-600">
            Couldn't find any doctors in{" "}
            <b className="capitalize">{decodedCity}</b>.
          </p>
        </div>

        {/* Show specialties as alternatives */}
        {sortedSpecialties.length > 0 && (
          <div>
            <h2 className="text-lg font-medium mb-4">Browse by specialty:</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {sortedSpecialties.slice(0, 6).map(([specSlug, specData]) => (
                <Link
                  key={specSlug}
                  href={`/doctors/${specSlug}`}
                  className="block"
                >
                  <div className="border rounded-lg p-4 bg-white hover:shadow-md transition cursor-pointer">
                    <h3 className="font-medium">{specData.name}</h3>
                    <p className="text-sm text-gray-600">
                      {specData.doctors.length}{" "}
                      {specData.doctors.length === 1 ? "doctor" : "doctors"}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
            {sortedSpecialties.length > 6 && (
              <p className="text-sm text-gray-500 mt-4">
                + {sortedSpecialties.length - 6} more specialties
              </p>
            )}
          </div>
        )}

        <div className="text-center mt-8">
          <Link
            href="/doctors"
            className="inline-block text-purple-600 hover:underline font-semibold"
          >
            Browse all doctors
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold capitalize">
        Doctors in {decodedCity}
      </h1>
      <p className="text-gray-600">
        Found {filteredDoctors.length}{" "}
        {filteredDoctors.length === 1 ? "doctor" : "doctors"}
      </p>

      <div className="grid md:grid-cols-2 gap-4">
        {filteredDoctors.map((doc) => {
          return (
            <Link key={doc._id} href={`/doctor/${doc._id}`} className="block">
              <div className="border rounded-lg p-4 bg-white hover:shadow-md transition cursor-pointer">
                <div className="flex items-start gap-4">
                  {doc.avatar && (
                    <img
                      src={doc.avatar}
                      alt={doc.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                  )}
                  <div className="flex-1">
                    <h2 className="font-medium text-lg">{doc.name}</h2>
                    <p className="text-sm text-gray-600 mt-1">
                      {doc.qualification}
                    </p>
                    <p className="text-sm text-gray-600">
                      {doc.experience} years experience
                    </p>
                    <p className="text-sm text-gray-500 mt-2">{doc.city}</p>
                    <p className="text-xs text-blue-600 font-medium mt-1">
                      {doc.specialization}
                    </p>
                    {doc.rating && (
                      <div className="mt-2 flex items-center gap-1">
                        <span className="text-yellow-500">★</span>
                        <span className="font-semibold text-sm">
                          {doc.rating}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
