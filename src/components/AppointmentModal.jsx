"use client";

import React, { useState, useEffect } from "react";
import { IoClose, IoChevronDown } from "react-icons/io5";
import { MdPeople, MdLocalHospital, MdLocationCity } from "react-icons/md";

import { SUPPORTED_CITIES } from "@/constants/cities";

const AppointmentModal = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    disease: "",
    doctorId: "",
    dob: "",
  });

  const [errors, setErrors] = useState({});
  const [selectedDoctorDiseases, setSelectedDoctorDiseases] = useState([]);
  const [doctors, setDoctors] = useState([]);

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

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!/^\d{10}$/.test(formData.phone))
      errs.phone = "Enter valid 10-digit number";
    if (!formData.city) errs.city = "Please select a city";
    if (!formData.disease) errs.disease = "Please select a disease";
    if (!formData.dob) errs.dob = "Date of Birth is required";
    if (!formData.doctorId) errs.doctorId = "Please select a doctor";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    // Handle form submission
    if (
      !formData.name ||
      !formData.phone ||
      !formData.city ||
      !formData.disease ||
      !formData.dob ||
      formData.disease === ""
    ) {
      setErr("Please fill all fields");
      return;
    }
    const checkPtient = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/patients/check`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: formData.phone }),
      }
    );
    const patientData = await checkPtient.json();

    if (patientData.data.exists) {
      const bookConsultation = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/appointments/${formData.doctorId}/book-appointment`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            patientId: patientData.data.patient._id,
            date: new Date(),
            time: "10:00 AM",
            location: formData.city,
            fees: 0,
            reason: formData.disease,
            type: "Patient Consultation",
          }),
        }
      );

      const appointmentData = await bookConsultation.json();
      if (appointmentData.success) {
        alert("Appointment booked successfully!");
        setFormData({
          name: "",
          phone: "",
          city: "",
          disease: "",
          dob: "",
          doctorId: "",
        });
        onClose();
      } else {
        alert("Failed to book appointment.");
      }
    } else {
      const createPatient = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/patients`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            doctorId: formData.doctorId,
            uid: `${formData.name.replace(" ", "")}${formData.phone}`,
            fullName: formData.name,
            phoneNumber: formData.phone,
            address: formData.city,
            title: formData.disease,
            dateOfBirth: formData.dob,
          }),
        }
      );

      const newPatientData = await createPatient.json();

      const bookConsultation = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/appointments/${formData.doctorId}/book-appointment`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            patientId: newPatientData.data.patient._id,
            date: new Date(),
            time: "10:00 AM",
            location: formData.city,
            fees: 0,
            reason: formData.disease,
            type: "Patient Consultation",
          }),
        }
      );

      const appointmentData = await bookConsultation.json();
      if (appointmentData.success) {
        alert("Appointment booked successfully!");
        setFormData({
          name: "",
          phone: "",
          city: "",
          disease: "",
          dob: "",
          doctorId: "",
        });
        onClose();
      } else {
        alert("Failed to book appointment.");
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl relative overflow-y-auto h-[90vh] md:h-fit"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 rounded-t-2xl bg-gradient-to-r from-purple-100 to-purple-50">
          <h2 className="text-lg font-semibold text-gray-800">
            Book Your Free Consultation
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-purple-600 transition p-1 rounded-full"
          >
            <IoClose size={24} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 p-6 gap-6">
          {/* Left Section */}
          <div className="space-y-6 border-r pr-4">
            <div>
              <h3 className="font-bold text-xl text-gray-800">
                Simplifying Surgery Experience
              </h3>
              <p className="text-gray-600 mt-2">
                Consult with our expert surgeon for{" "}
                <span className="text-purple-600 font-medium">
                  50+ diseases
                </span>
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 bg-purple-50 p-4 rounded-xl text-center">
              <div className="flex flex-col items-center">
                <MdPeople className="text-2xl text-purple-600" />
                <span className="font-bold text-lg">3M+</span>
                <span className="text-sm">Patients</span>
              </div>
              <div className="flex flex-col items-center">
                <MdLocalHospital className="text-2xl text-purple-600" />
                <span className="font-bold text-lg">150+</span>
                <span className="text-sm">Clinics</span>
              </div>
              <div className="flex flex-col items-center">
                <MdLocationCity className="text-2xl text-purple-600" />
                <span className="font-bold text-lg">30+</span>
                <span className="text-sm">Cities</span>
              </div>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 text-sm text-gray-700">
              <p className="mb-2">
                <strong className="text-purple-600">Next Steps:</strong>
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  Our care coordinator will call you after details are shared
                </li>
                <li>They’ll understand your symptoms and condition</li>
                <li>Your consultation will be scheduled promptly</li>
              </ul>
            </div>
          </div>

          {/* Right Section (Form) */}
          <div className="space-y-5">
            <div>
              <input
                type="text"
                placeholder="Patient Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 ${
                  errors.name
                    ? "border-red-500"
                    : "border-gray-300 focus:ring-purple-300"
                }`}
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name}</p>
              )}
            </div>

            <div>
              <input
                type="text"
                placeholder="Enter 10 Digit Mobile Number"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 ${
                  errors.phone
                    ? "border-red-500"
                    : "border-gray-300 focus:ring-purple-300"
                }`}
              />
              {errors.phone && (
                <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
              )}
            </div>

            <div>
              <input
                type="date"
                placeholder="Enter DOB"
                value={formData.dob}
                onChange={(e) =>
                  setFormData({ ...formData, dob: e.target.value })
                }
                className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 ${
                  errors.dob
                    ? "border-red-500"
                    : "border-gray-300 focus:ring-purple-300"
                }`}
              />
              {errors.dob && (
                <p className="text-red-500 text-xs mt-1">{errors.dob}</p>
              )}
            </div>

            {/* City Dropdown */}
            <div className="relative">
              <select
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
                className={`w-full appearance-none px-4 py-3 border rounded-xl text-sm pr-10 focus:outline-none focus:ring-2 ${
                  errors.city
                    ? "border-red-500"
                    : "border-gray-300 focus:ring-purple-300"
                }`}
              >
                <option value="">Select City</option>
                {SUPPORTED_CITIES.map((city, index) => (
                  <option key={index} value={city}>
                    {city}
                  </option>
                ))}
              </select>
              <IoChevronDown className="absolute top-4 right-3 text-gray-500 pointer-events-none" />
              {errors.city && (
                <p className="text-red-500 text-xs mt-1">{errors.city}</p>
              )}
            </div>

            {/* Doctor Dropdown */}
            <div className="relative">
              <select
                value={formData.doctorId}
                onChange={(e) => {
                  const docId = e.target.value;
                  setFormData({ ...formData, doctorId: docId });

                  const selectedDoc = doctors.find((d) => d._id === docId);

                  // update diseases for selected doctor
                  setSelectedDoctorDiseases(selectedDoc?.surgeries || []);
                }}
                className="w-full appearance-none px-4 py-3 border rounded-xl text-sm pr-10 focus:outline-none focus:ring-2 border-gray-300 focus:ring-purple-300"
              >
                <option value="">Select Doctor</option>
                {doctors.map((doc) => (
                  <option key={doc._id} value={doc._id}>
                    {doc.name}
                  </option>
                ))}
              </select>
              <IoChevronDown className="absolute top-4 right-3 text-gray-500 pointer-events-none" />
            </div>

            {/* Disease Dropdown */}
            <div className="relative">
              <select
                value={formData.disease}
                onChange={(e) =>
                  setFormData({ ...formData, disease: e.target.value })
                }
                className="w-full appearance-none px-4 py-3 border rounded-xl text-sm pr-10 focus:outline-none focus:ring-2 border-gray-300 focus:ring-purple-300"
              >
                <option value="">Select Disease</option>

                {selectedDoctorDiseases.length > 0 ? (
                  selectedDoctorDiseases.map((d, index) => (
                    <option key={index} value={d}>
                      {d}
                    </option>
                  ))
                ) : (
                  <option disabled>Select a doctor first</option>
                )}
              </select>

              <IoChevronDown className="absolute top-4 right-3 text-gray-500 pointer-events-none" />
            </div>

            {/* Submit Button */}
            <div className="flex justify-between items-center pt-2">
              <span className="text-purple-600 font-medium text-sm">
                Free Consultation
              </span>
              <button
                type="submit"
                className="bg-[#8F6CB4] hover:bg-purple-700 text-white px-6 py-2 rounded-full text-sm transition"
              >
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AppointmentModal;
