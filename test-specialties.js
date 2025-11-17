const { specialtiesData } = require('./src/components/data/specialtiesData');

console.log('Number of specialties:', specialtiesData.length);
console.log('First 5 specialties:');
specialtiesData.slice(0, 5).forEach((s, i) => {
  console.log(`${i + 1}. Title: ${s.title}, Slug: ${s.slug}`);
});

// Check for any invalid data
const invalidSpecialties = specialtiesData.filter(s => !s.title || !s.slug);
console.log('Invalid specialties:', invalidSpecialties.length);

// Check for duplicate slugs
const slugs = specialtiesData.map(s => s.slug);
const uniqueSlugs = [...new Set(slugs)];
console.log('Total slugs:', slugs.length);
console.log('Unique slugs:', uniqueSlugs.length);

if (slugs.length !== uniqueSlugs.length) {
  console.log('Duplicate slugs found!');
  const duplicates = slugs.filter((slug, index) => slugs.indexOf(slug) !== index);
  console.log('Duplicate slugs:', [...new Set(duplicates)]);
}