"use client";
import React, { useEffect, useMemo, useState } from "react";

export default function CompareDoctors({ treatmentKey = "piles" }) {
  const [shortlist, setShortlist] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load shortlist from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem("saaro.shortlist");
      if (raw) setShortlist(JSON.parse(raw));
    } catch {}
  }, []);

  // Fetch doctors from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const resp = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/doctors`
        );

        if (!resp.ok) throw new Error("Failed to fetch doctors");

        const data = await resp.json();
        setDoctors(data?.data?.doctors || []);
      } catch (err) {
        console.error("Error fetching doctors:", err);
        setError(err.message);
        setDoctors([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter doctors by treatment (specialization or surgeries)
  const rows = useMemo(() => {
    return doctors.filter((d) => {
      const spec = d.specialization?.toLowerCase() || "";
      const key = treatmentKey.toLowerCase();

      // match specialization or surgeries
      const surgeriesMatch = Array.isArray(d.surgeries)
        ? d.surgeries.some((s) => s.toLowerCase().includes(key))
        : false;

      return spec.includes(key) || surgeriesMatch;
    });
  }, [doctors, treatmentKey]);

  // Add/remove shortlist (max 3)
  const toggleShortlist = (name) => {
    const next = shortlist.includes(name)
      ? shortlist.filter((n) => n !== name)
      : [...shortlist, name].slice(-3);

    setShortlist(next);
    try {
      localStorage.setItem("saaro.shortlist", JSON.stringify(next));
    } catch {}
  };

  // Doctors selected for compare
  const compareSet = rows.filter((r) => shortlist.includes(r.name)).slice(0, 3);

  return (
    <div className="bg-white rounded-xl border p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold">Compare doctors</h3>
        <div className="text-[11px] text-gray-500">
          Treatment: {treatmentKey}
        </div>
      </div>

      {/* Loading / Error */}
      {loading && <p className="text-xs text-gray-500">Loading...</p>}
      {error && <p className="text-xs text-red-500">{error}</p>}

      {/* Doctor list */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
        {rows.map((r, idx) => (
          <div key={idx} className="border rounded-lg p-3">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm font-medium">{r.name}</div>
                <div className="text-[11px] text-gray-500">
                  {r.experience}+ yrs · ⭐ {r.rating} · ₹{r.feeText || "N/A"}
                </div>
              </div>

              <button
                className={`text-[11px] px-2 py-1 rounded-full border ${
                  shortlist.includes(r.name)
                    ? "bg-[#8F6CB4] text-white border-[#8F6CB4]"
                    : "text-[#8F6CB4] border-[#8F6CB4]"
                }`}
                onClick={() => toggleShortlist(r.name)}
              >
                {shortlist.includes(r.name) ? "Shortlisted" : "Shortlist"}
              </button>
            </div>
          </div>
        ))}

        {rows.length === 0 && (
          <p className="text-xs text-gray-500">No doctors found.</p>
        )}
      </div>

      {/* Compare table */}
      <div className="overflow-auto">
        <table className="min-w-[600px] w-full text-sm">
          <thead>
            <tr className="text-left text-gray-600">
              <th className="py-2 pr-3">Attribute</th>
              {compareSet.map((c, i) => (
                <th key={i} className="py-2 pr-3">
                  {c.name}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            <tr className="border-t">
              <td className="py-2 pr-3 text-gray-500">Experience</td>
              {compareSet.map((c, i) => (
                <td key={i} className="py-2 pr-3">
                  {c.experience}+ years
                </td>
              ))}
            </tr>

            <tr className="border-t">
              <td className="py-2 pr-3 text-gray-500">Rating</td>
              {compareSet.map((c, i) => (
                <td key={i} className="py-2 pr-3">
                  ⭐ {c.rating}
                </td>
              ))}
            </tr>

            <tr className="border-t">
              <td className="py-2 pr-3 text-gray-500">Fee</td>
              {compareSet.map((c, i) => (
                <td key={i} className="py-2 pr-3">
                  ₹{c.feeText || "N/A"}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {compareSet.length === 0 && (
        <div className="text-xs text-gray-500 mt-3">
          Add 2–3 doctors to shortlist to compare.
        </div>
      )}
    </div>
  );
}
