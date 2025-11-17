import React, { useState } from "react";
import { IoChevronDown } from "react-icons/io5";

const cities = ["Jaipur", "Mumbai", "Bangalore", "Delhi"];

const ConsultationForm = ({ doctorName, doctorId, doctorSurgeries }) => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    topCity: "Jaipur",
    issue: "",
    dob: "",
  });

  const [err, setErr] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Handle form submission
    if (
      !form.name ||
      !form.phone ||
      !form.city ||
      !form.issue ||
      !form.dob ||
      form.issue === ""
    ) {
      setErr("Please fill all fields");
      return;
    }
    const checkPtient = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/patients/check`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: form.phone }),
      }
    );
    const patientData = await checkPtient.json();

    if (patientData.data.exists) {
      const bookConsultation = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/appointments/${doctorId}/book-appointment`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            patientId: patientData.data.patient._id,
            date: new Date(),
            time: "10:00 AM",
            location: form.city,
            fees: 0,
            reason: form.issue,
            type: "Patient Consultation",
          }),
        }
      );

      const appointmentData = await bookConsultation.json();
      if (appointmentData.success) {
        alert("Appointment booked successfully!");
        setForm({
          name: "",
          phone: "",
          city: "",
          topCity: "Jaipur",
          issue: "",
          dob: "",
        });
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
            doctorId: doctorId,
            uid: `${form.name.replace(" ", "")}${form.phone}`,
            fullName: form.name,
            phoneNumber: form.phone,
            address: form.city,
            title: form.issue,
            dateOfBirth: form.dob,
          }),
        }
      );

      const newPatientData = await createPatient.json();

      const bookConsultation = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/appointments/${doctorId}/book-appointment`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            patientId: newPatientData.data.patient._id,
            date: new Date(),
            time: "10:00 AM",
            location: form.city,
            fees: 0,
            reason: form.issue,
            type: "Patient Consultation",
          }),
        }
      );

      const appointmentData = await bookConsultation.json();
      if (appointmentData.success) {
        alert("Appointment booked successfully!");
        setForm({
          name: "",
          phone: "",
          city: "",
          topCity: "Jaipur",
          issue: "",
          dob: "",
        });
      } else {
        alert("Failed to book appointment.");
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#F7F2FC] rounded-xl p-6 shadow-md"
    >
      <h3 className="text-lg text-[#815AAC] font-semibold text-center mb-4">
        Consult {doctorName}
      </h3>

      <div className="space-y-4 text-sm">
        <input
          required
          type="text"
          placeholder="Patient Full Name"
          className="w-full px-3 py-2 border border-[#8F6CB4] h-[51px] bg-white rounded-md"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          required
          type="tel"
          placeholder="Mobile Number"
          className="w-full px-3 py-2 border border-[#8F6CB4] h-[51px] bg-white rounded-md"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        {/* Address */}

        <input
          required
          type="text"
          placeholder="Address"
          className="w-full px-3 py-2 border border-[#8F6CB4] h-[51px] bg-white rounded-md"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
        />

        <input
          required
          type="date"
          placeholder="Date of Birth"
          className="w-full px-3 py-2 border border-[#8F6CB4] h-[51px] bg-white rounded-md"
          value={form.dob}
          onChange={(e) => setForm({ ...form, dob: e.target.value })}
        />

        {/* Top Cities */}
        <div className="flex flex-wrap gap-2">
          <p className="text-[10px] text-[#8F6CB4] block w-full">Top Cities</p>
          {cities.map((city) => (
            <button
              key={city}
              type="button"
              className={`px-4 py-1 rounded-[5px] h-[31px] border text-sm ${
                form.topCity === city
                  ? "bg-[#8F6CB4] text-white"
                  : "bg-transparent text-black"
              }`}
              onClick={() => setForm({ ...form, topCity: city })}
            >
              {city}
            </button>
          ))}
        </div>

        {/* Symptoms Dropdown with custom arrow */}
        <div className="relative">
          <select
            className="w-full px-3 py-2 border border-[#8F6CB4] h-[51px] bg-white rounded-md appearance-none"
            value={form.issue}
            onChange={(e) => setForm({ ...form, issue: e.target.value })}
          >
            <option value="">Select symptoms/disease/treatment</option>
            {doctorSurgeries &&
              doctorSurgeries.map((surgery, i) => (
                <option key={i} value={surgery}>
                  {surgery}
                </option>
              ))}
          </select>
          <IoChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8F6CB4] pointer-events-none" />
        </div>

        <button
          type="submit"
          className="w-full bg-[#8F6CB4] h-[51px] text-white py-2 rounded-full font-semibold mt-2
                    transition duration-200 hover:scale-105 active:scale-95 hover:bg-[#7a57a0]"
        >
          Book a free appointment
        </button>
        {err && <p className="text-red-500 text-sm text-center">{err}</p>}
      </div>
    </form>
  );
};

export default ConsultationForm;
