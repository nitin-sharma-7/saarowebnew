import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const AppointmentForm = ({
  topCities = [],
  initialCity = "Jaipur",
  onCityNavigate,
  doctors = [],
  surgeryName = "",
}) => {
  const router = useRouter();
  const [selectedCity, setSelectedCity] = useState(initialCity || "Jaipur");
  const [err, setErr] = useState(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    treatment: surgeryName || "",
    DOB: "",
    doctorId: "",
  });

  useEffect(() => {
    if (initialCity && initialCity !== selectedCity) {
      setSelectedCity(initialCity);
    }
  }, [initialCity]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !form.name ||
      !form.phone ||
      !selectedCity ||
      !form.treatment ||
      !form.DOB ||
      form.treatment === ""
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

    if (patientData?.data.exists) {
      const bookConsultation = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/appointments/${form.doctorId}/book-appointment`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            patientId: patientData.data.patient._id,
            date: new Date(),
            time: "10:00 AM",
            location: selectedCity,
            fees: 0,
            reason: form.treatment,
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
          treatment: surgeryName || "",
          DOB: "",
          doctorId: "",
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
            doctorId: form.doctorId,
            uid: `${form.name.replace(" ", "")}${form.phone}`,
            fullName: form.name,
            phoneNumber: form.phone,
            address: selectedCity,
            title: form.treatment,
            dateOfBirth: form.DOB,
          }),
        }
      );

      const newPatientData = await createPatient.json();

      const bookConsultation = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/appointments/${form.doctorId}/book-appointment`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            patientId: newPatientData.data.patient._id,
            date: new Date(),
            time: "10:00 AM",
            location: selectedCity,
            fees: 0,
            reason: form.treatment,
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
          treatment: surgeryName || "",
          DOB: "",
          doctorId: "",
        });
      } else {
        alert("Failed to book appointment.");
      }
    }
  };

  const goToCity = (city) => {
    setSelectedCity(city);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-[500px] bg-white flex flex-col items-center rounded-2xl p-7 shadow-xl"
    >
      <h3 className="text-xl text-center font-semibold text-gray-900 mb-4">
        Book a Free Appointment
      </h3>

      <input
        type="text"
        name="name"
        required
        value={form.name}
        onChange={handleChange}
        placeholder="Patient Name"
        className="w-full mb-3 px-4 h-[51px] bg-[#EFEFEF] placeholder-black text-black py-2 border border-[#E4E4E4] rounded-md text-sm"
      />
      <input
        type="text"
        name="phone"
        required
        value={form.phone}
        onChange={handleChange}
        placeholder="Mobile Number"
        className="w-full mb-3 px-4 py-2 h-[51px] bg-[#EFEFEF] placeholder-black text-black border border-[#E4E4E4] rounded-md text-sm"
      />
      <input
        type="date"
        name="DOB"
        required
        value={form.DOB}
        onChange={handleChange}
        placeholder="Date of Birth"
        className="w-full mb-3 px-4 py-2 h-[51px] bg-[#EFEFEF] placeholder-black text-black border border-[#E4E4E4] rounded-md text-sm"
      />
      <input
        type="text"
        name="city"
        required
        value={selectedCity}
        onChange={(e) => setSelectedCity(e.target.value)}
        placeholder="Select your city"
        className="w-full mb-3 px-4 py-2 h-[51px] bg-[#EFEFEF] placeholder-black text-black border border-[#E4E4E4] rounded-md text-sm"
      />

      <select
        required
        onChange={handleChange}
        name="doctorId"
        className="w-full mb-4 px-4 py-2 h-[51px] bg-[#EFEFEF] text-black border border-[#E4E4E4] rounded-md text-sm"
      >
        <option value="">Select Doctor</option>
        {doctors.map((doctor) => (
          <option key={doctor._id} value={doctor._id}>
            {doctor.name}
          </option>
        ))}
      </select>

      <div className="mb-3">
        <p className="text-sm font-medium mb-2 text-gray-900">Top Cities</p>
        <div className="flex flex-wrap gap-2">
          {topCities.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => goToCity(city)}
              className={`px-3 py-1 h-[31px] w-[103px] rounded-[5px] text-sm border transition-all ${
                selectedCity === city
                  ? "bg-[#8F6CB4] text-white border-purple-600"
                  : "text-gray-600 border-[#8F6CB4] bg-transparent"
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      <input
        type="text"
        name="treatment"
        required
        value={form.treatment}
        onChange={handleChange}
        placeholder="Select symptoms/disease/treatment"
        className="w-full mb-4 px-4 py-2 h-[51px] bg-[#EFEFEF] text-black placeholder-black border border-[#E4E4E4] rounded-md text-sm"
      />

      <button
        type="submit"
        className="bg-[#8F6CB4] text-white py-2 rounded-full px-4 font-medium"
      >
        Book a free appointment
      </button>
    </form>
  );
};

export default AppointmentForm;
