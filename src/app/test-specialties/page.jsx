import { specialtiesData, findSpecialtyBySlug } from "@/components/data/specialtiesData";

export default function TestSpecialtiesPage() {
  console.log('Specialties data length:', specialtiesData.length);
  console.log('First specialty:', specialtiesData[0]);
  console.log('Finding neurologist:', findSpecialtyBySlug('neurologist'));
  
  return (
    <div>
      <h1>Test Specialties Page</h1>
      <p>Specialties data length: {specialtiesData.length}</p>
      <p>First specialty: {specialtiesData[0]?.title} ({specialtiesData[0]?.slug})</p>
      <p>Neurologist: {findSpecialtyBySlug('neurologist')?.title} ({findSpecialtyBySlug('neurologist')?.slug})</p>
    </div>
  );
}