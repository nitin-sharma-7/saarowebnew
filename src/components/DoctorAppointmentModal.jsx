"use client";

import React, { useState } from "react";
import StepIndicator from "./ui/StepIndicator";
import Image from "next/image";

export default function DoctorAppointmentModal({ doctor, onClose }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    disease: "",
    doctorName: doctor?.name || "",
    patientName: "",
    mobileNumber: "",
    dateOfBirth: "",
    city: "",
    date: null, // Store Date object
    dateDisplay: "", // Store display string
    time: "",
    slot: "",
    teleconsult: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [successId, setSuccessId] = useState(null);
  const [submitError, setSubmitError] = useState("");

  const mobileOk = /^\+?\d{10,13}$/.test(form.mobileNumber.trim());
  const canNextStep1 = !!form.disease && !!form.doctorName;
  const canNextStep2 =
    !!form.patientName && mobileOk && !!form.city && !!form.dateOfBirth;

  const closeOnBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose?.();
  };

  // Generate date slots from doctor.availableDates or fallback next 5 days
  const dateSlots = (() => {
    const src = doctor?.availableDates || [];
    const fmt = (d) => ({
      display: d.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      }),
      value: d,
    });
    if (src.length) return src.map((s) => fmt(new Date(s)));
    const today = new Date();
    return Array.from({ length: 5 }, (_, i) => {
      const date = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate() + i
      );
      return fmt(date);
    });
  })();

  // Generate time slots based on selected city's clinic timings (45 minutes interval)
  const generateTimeSlots = (city) => {
    if (!city || !doctor?.opdLocations) return [];

    // Find the clinic location for the selected city
    const location = doctor.opdLocations.find((opd) => opd.city === city);
    if (!location || !location.startTime || !location.endTime) return [];

    const slots = [];
    // Parse UTC time strings (e.g., "09:00:00.000Z") and extract hours/minutes
    const parseTime = (timeStr) => {
      // Handle formats like "09:00:00.000Z" or "09:00:00"
      const cleanTime = timeStr.replace(/Z$/, "").split(".")[0]; // Remove Z and milliseconds
      const [hours, minutes] = cleanTime.split(":").map(Number);
      return { hours: hours || 0, minutes: minutes || 0 };
    };

    const start = parseTime(location.startTime);
    const end = parseTime(location.endTime);
    const slotMins = 45; // Fixed 45 minutes interval

    // Create date objects for time calculations
    const startDate = new Date();
    startDate.setHours(start.hours, start.minutes, 0, 0);
    const endDate = new Date();
    endDate.setHours(end.hours, end.minutes, 0, 0);

    let currentTime = new Date(startDate);

    while (currentTime < endDate) {
      const hours = currentTime.getHours();
      const minutes = currentTime.getMinutes();
      const ampm = hours >= 12 ? "PM" : "AM";
      const displayHours = hours % 12 || 12;
      const displayMinutes = minutes.toString().padStart(2, "0");
      slots.push(`${displayHours}:${displayMinutes} ${ampm}`);

      // Add 45 minutes to current time
      currentTime.setMinutes(currentTime.getMinutes() + slotMins);
    }

    return slots;
  };

  // Get time slots for the selected city
  const timeSlots = generateTimeSlots(form.city);

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/30 flex items-center justify-center"
      onClick={closeOnBackdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-title"
    >
      <div className="bg-white w-full max-w-4xl rounded-2xl overflow-auto shadow-xl p-12">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 pt-[60px]">
          <div className="text-sm">
            <span id="appointment-title" className="font-semibold">
              Book an appointment
            </span>{" "}
            {doctor?.name && (
              <>
                with{" "}
                <span className="text-[#7A42FF] font-medium">
                  {doctor.name}
                </span>
              </>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-gray-500 hover:text-black"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t">
          {/* Left panel - steps */}
          <div className="p-8">
            <h2 className="text-[24px] font-semibold">
              Book a Free Appointment
            </h2>
            <div className="mt-4">
              <StepIndicator currentStep={step} />
            </div>

            {step === 1 && (
              <div className="mt-8 space-y-6">
                <p className="text-[16px]">Please select service</p>
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Disease
                  </label>
                  <select
                    value={form.disease}
                    onChange={(e) =>
                      setForm({ ...form, disease: e.target.value })
                    }
                    className="w-full border border-gray-300 bg-[#F0F0F0] text-[#4B4B4B] rounded px-4 py-2"
                  >
                    <option value="">Select your treatment</option>
                    {doctor?.surgeries?.map((sur) => (
                      <option key={sur} value={sur}>
                        {sur}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Doctor
                  </label>
                  <select
                    value={form.doctorName}
                    onChange={(e) =>
                      setForm({ ...form, doctorName: e.target.value })
                    }
                    className="w-full border border-gray-300 bg-[#F0F0F0] text-[#4B4B4B] rounded px-4 py-2"
                  >
                    <option value="">Select a doctor</option>
                    <option value={doctor?.name || "Dr. Ankit Sharma"}>
                      {doctor?.name || "Dr. Ankit Sharma"}
                    </option>
                  </select>
                </div>
                <p className="text-xs text-gray-500">
                  By submitting this request, you are agreeing to our{" "}
                  <span className="text-blue-500 underline">
                    privacy policy
                  </span>
                  .
                </p>
                <div className="flex justify-between">
                  <button
                    onClick={onClose}
                    className="border border-[#8F6CB4] px-6 py-2 rounded-full"
                  >
                    Back
                  </button>
                  <button
                    disabled={!canNextStep1}
                    onClick={() => setStep(2)}
                    className={`px-6 py-2 rounded-full ${
                      canNextStep1
                        ? "bg-purple-600 text-white"
                        : "bg-gray-300 text-gray-600 cursor-not-allowed"
                    }`}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="mt-8 space-y-6">
                <p className="text-[16px]">Submit your details</p>
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Patient Name
                  </label>
                  <input
                    value={form.patientName}
                    onChange={(e) =>
                      setForm({ ...form, patientName: e.target.value })
                    }
                    placeholder="Enter patient name"
                    className="w-full border border-gray-300 bg-[#F0F0F0] text-[#4B4B4B] rounded px-4 py-2"
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Mobile Number
                  </label>
                  <input
                    value={form.mobileNumber}
                    onChange={(e) =>
                      setForm({ ...form, mobileNumber: e.target.value })
                    }
                    placeholder="+91 9876543210"
                    className="w-full border border-gray-300 bg-[#F0F0F0] text-[#4B4B4B] rounded px-4 py-2"
                  />
                  {!mobileOk && form.mobileNumber && (
                    <div className="text-xs text-red-600 mt-1">
                      Enter a valid mobile number (10–13 digits)
                    </div>
                  )}
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={form.dateOfBirth}
                    onChange={(e) =>
                      setForm({ ...form, dateOfBirth: e.target.value })
                    }
                    className="w-full border border-gray-300 bg-[#F0F0F0] text-[#4B4B4B] rounded px-4 py-2"
                  />
                  {!form.dateOfBirth && form.mobileNumber && (
                    <div className="text-xs text-red-600 mt-1">
                      Date of Birth is required
                    </div>
                  )}
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Select city
                  </label>
                  <select
                    value={form.city}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        city: e.target.value,
                        date: null,
                        dateDisplay: "",
                        time: "",
                        slot: "",
                      })
                    }
                    className="w-full border border-gray-300 bg-[#F0F0F0] text-[#4B4B4B] rounded px-4 py-2"
                  >
                    <option value="">Select city</option>
                    {doctor?.opdLocations?.map((opd) => (
                      <option key={opd._id} value={opd.city}>
                        {opd.city}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    id="teleconsult"
                    type="checkbox"
                    checked={form.teleconsult}
                    onChange={(e) =>
                      setForm({ ...form, teleconsult: e.target.checked })
                    }
                  />
                  <label
                    htmlFor="teleconsult"
                    className="text-sm text-gray-700"
                  >
                    Prefer Teleconsultation
                  </label>
                </div>
                <p className="text-xs text-gray-500">
                  By submitting this request, you are agreeing to our{" "}
                  <span className="text-blue-500 underline">
                    privacy policy
                  </span>
                  .
                </p>
                <div className="flex justify-between">
                  <button
                    onClick={() => setStep(1)}
                    className="border border-[#8F6CB4] px-6 py-2 rounded-full"
                  >
                    Back
                  </button>
                  <button
                    disabled={!canNextStep2}
                    onClick={() => setStep(3)}
                    className={`px-6 py-2 rounded-full ${
                      canNextStep2
                        ? "bg-purple-600 text-white"
                        : "bg-gray-300 text-gray-600 cursor-not-allowed"
                    }`}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="mt-8 space-y-6">
                <p className="text-[16px]">Pick your slot</p>

                {/* Date Selection */}
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    Select Date
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-w-md">
                    {dateSlots.map((dateSlot, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            date: dateSlot.value,
                            dateDisplay: dateSlot.display,
                            time: "",
                            slot: "",
                          })
                        }
                        className={`px-3 py-2 rounded-md border text-sm ${
                          form.dateDisplay === dateSlot.display
                            ? "bg-[#8F6CB4] text-white border-[#8F6CB4]"
                            : "border-gray-300 text-gray-700"
                        }`}
                      >
                        {dateSlot.display}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Selection - Only show if date is selected and city is selected */}
                {form.date && (
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      Select Time
                    </p>
                    {!form.city ? (
                      <div className="text-xs text-red-600">
                        Please go back and select a city first
                      </div>
                    ) : timeSlots.length === 0 ? (
                      <div className="text-xs text-gray-600">
                        No time slots available for this city
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-w-md">
                        {timeSlots.map((time) => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => {
                              const fullSlot = `${form.dateDisplay} ${time}`;
                              setForm({ ...form, time, slot: fullSlot });
                            }}
                            className={`px-3 py-2 rounded-md border text-sm ${
                              form.time === time
                                ? "bg-[#8F6CB4] text-white border-[#8F6CB4]"
                                : "border-gray-300 text-gray-700"
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {!form.date && (
                  <div className="text-xs text-red-600">
                    Please select a date
                  </div>
                )}
                {form.date &&
                  !form.time &&
                  form.city &&
                  timeSlots.length > 0 && (
                    <div className="text-xs text-red-600">
                      Please select a time
                    </div>
                  )}
                <p className="text-xs text-gray-500">
                  By submitting this request, you are agreeing to our{" "}
                  <span className="text-blue-500 underline">
                    privacy policy
                  </span>
                  .
                </p>
                {submitError && (
                  <div className="text-red-600 text-sm text-center">
                    {submitError}
                  </div>
                )}
                {!successId ? (
                  <div className="flex flex-col items-center gap-4">
                    <button
                      disabled={submitting || !form.date || !form.time}
                      onClick={async () => {
                        try {
                          setSubmitting(true);
                          setSubmitError("");

                          // Clean phone number (remove spaces, +91, etc.)
                          const cleanPhone = form.mobileNumber
                            .replace(/\D/g, "")
                            .slice(-10);

                          // Check if patient exists
                          const checkPatient = await fetch(
                            `${process.env.NEXT_PUBLIC_API_URL}/api/patients/check`,
                            {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({ phone: cleanPhone }),
                            }
                          );
                          const patientData = await checkPatient.json();

                          let patientId;

                          if (patientData.data?.exists) {
                            // Patient exists, use their ID
                            patientId = patientData.data.patient._id;
                          } else {
                            // Create new patient
                            const createPatient = await fetch(
                              `${process.env.NEXT_PUBLIC_API_URL}/api/patients`,
                              {
                                method: "POST",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({
                                  doctorId: doctor?._id || "",
                                  uid: `${form.patientName.replace(
                                    /\s/g,
                                    ""
                                  )}${cleanPhone}`,
                                  fullName: form.patientName,
                                  phoneNumber: cleanPhone,
                                  address: form.city,
                                  title: form.disease,
                                  dateOfBirth: form.dateOfBirth,
                                }),
                              }
                            );

                            const newPatientData = await createPatient.json();
                            if (!newPatientData.data?.patient?._id) {
                              throw new Error("Failed to create patient");
                            }
                            patientId = newPatientData.data.patient._id;
                          }

                          // Book appointment using the stored date value
                          const bookConsultation = await fetch(
                            `${process.env.NEXT_PUBLIC_API_URL}/api/appointments/${doctor?._id}/book-appointment`,
                            {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                patientId: patientId,
                                date: form.date,
                                time: form.time,
                                location: form.city,
                                fees: 0,
                                reason: form.disease,
                                type: "Patient Consultation",
                              }),
                            }
                          );

                          const appointmentData = await bookConsultation.json();
                          if (appointmentData.success) {
                            setSuccessId(
                              appointmentData.data?.appointment?._id || "ok"
                            );
                          } else {
                            throw new Error(
                              appointmentData.message ||
                                "Failed to book appointment"
                            );
                          }
                        } catch (e) {
                          setSubmitError(
                            e.message ||
                              "Could not book appointment. Please try again."
                          );
                        } finally {
                          setSubmitting(false);
                        }
                      }}
                      className={`w-[300px] px-6 py-2 rounded-full text-white ${
                        submitting || !form.date || !form.time
                          ? "bg-[#8F6CB4]/60 cursor-not-allowed"
                          : "bg-[#8F6CB4]"
                      }`}
                    >
                      {submitting ? "Booking…" : "Book a free appointment"}
                    </button>
                    <button
                      onClick={() => setStep(2)}
                      className="border border-[#8F6CB4] w-[300px] px-6 py-2 rounded-full"
                    >
                      Back
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3 text-center">
                    <div className="text-green-600 font-medium">
                      Appointment request received
                    </div>
                    <div className="text-sm text-gray-600">
                      Reference ID: {successId}
                    </div>
                    <button
                      onClick={onClose}
                      className="mt-2 bg-[#8F6CB4] text-white px-6 py-2 rounded-full"
                    >
                      Close
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right panel - doctor visual */}
          <div className="relative min-h-[540px]">
            <Image
              src="/cabin.png"
              alt="Clinic"
              fill
              className="object-cover"
            />
            {doctor && (
              <div className="absolute left-4 bottom-6 right-4 bg-white/95 rounded-2xl border shadow p-4 flex gap-3">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100">
                  <Image
                    src="/people/sampledoctor.png"
                    alt={doctor.name}
                    width={64}
                    height={64}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-green-700 font-medium">
                    You’re booking our certified doctor
                  </div>
                  <div className="font-semibold">{doctor.name}</div>
                  <div className="text-sm text-gray-600">
                    {doctor.experience}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {doctor.qualification}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
