import { doctorDummyData } from "@/components/data/doctorDummyData";
import { toSlug } from "@/utils/slug";

export default function TestPage() {
  // Get all unique cities and their slugs
  const cities = [...new Set(doctorDummyData.map(doc => doc.city))];
  const citySlugs = cities.map(city => ({
    original: city,
    slug: toSlug(city)
  }));

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Doctor Data Test</h1>
      
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Cities in Data</h2>
        <ul className="list-disc pl-5">
          {citySlugs.map((city, index) => (
            <li key={index}>
              {city.original} → {city.slug}
            </li>
          ))}
        </ul>
      </div>
      
      <div>
        <h2 className="text-xl font-semibold mb-2">Jaipur Doctors</h2>
        {doctorDummyData.filter(doc => doc.city === "Jaipur").length > 0 ? (
          <ul className="list-disc pl-5">
            {doctorDummyData.filter(doc => doc.city === "Jaipur").map(doc => (
              <li key={doc.id}>
                {doc.name} - {doc.city} (slug: {toSlug(doc.city)})
              </li>
            ))}
          </ul>
        ) : (
          <p>No doctors found in Jaipur</p>
        )}
      </div>
    </div>
  );
}