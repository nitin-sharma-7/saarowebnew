// Central specialties data for brand UI and SEO
// Each item: { title, slug, short, keywords }

const slugify = (s) => (s || '')
  .toString()
  .trim()
  .toLowerCase()
  .replace(/\s*\([^)]*\)\s*/g, ' ') // remove parentheticals
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

export const specialtiesData = [
  'General Physician',
  'Cardiologist',
  'Dermatologist',
  'Neurologist',
  'Psychiatrist',
  'Gastroenterologist',
  'Nephrologist',
  'Urologist',
  'Pulmonologist',
  'Endocrinologist',
  'Rheumatologist',
  'Oncologist',
  'Hematologist',
  'Immunologist',
  'Infectious Disease Specialist',
  'General Surgeon',
  'Laparoscopic Surgeon',
  'Orthopedic Surgeon',
  'Neurosurgeon',
  'Plastic Surgeon',
  'Cardiothoracic Surgeon',
  'ENT Surgeon (Ear, Nose, Throat)',
  'Vascular Surgeon',
  'Bariatric Surgeon',
  'Uro-Surgeon',
  'Colorectal Surgeon',
  'Surgical Oncologist',
  'Gynecologist / Obstetrician',
  'Pediatrician',
  'Neonatologist',
  'Fertility Specialist / IVF',
  'Lactation Consultant',
  'Ophthalmologist',
  'ENT (Ear, Nose, Throat) Specialist',
  'Diabetologist',
  'Geriatrician (Elderly Care)',
  'Pain Management Specialist',
  'Sleep Medicine Specialist',
  'Psychologist',
  'Child Psychologist',
  'Clinical Psychologist',
  'Counsellor / Therapist',
  'Physiotherapist',
  'Occupational Therapist',
  'Speech Therapist',
  'Audiologist',
  'Acupuncturist',
  'Chiropractor',
  'Prosthetist & Orthotist',
  'Dietitian / Nutritionist',
  'Wellness Coach',
  'Weight Management Specialist',
  'Ayurveda',
  'Homeopathy',
  'Siddha',
  'Unani',
  'Yoga & Naturopathy',
  'Acupressure Specialist',
].map((title) => ({
  title,
  slug: slugify(title),
  short: `${title} near you. Book appointments with trusted ${title.toLowerCase()}s.`,
  keywords: `${title}, best ${title.toLowerCase()}, ${title.toLowerCase()} near me, top ${title.toLowerCase()} in city`,
}));

export const titleToSlug = new Map(specialtiesData.map((s) => [s.title, s.slug]));

export const findSpecialtyBySlug = (slug) => specialtiesData.find((s) => s.slug === slug);
