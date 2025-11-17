import fs from "fs";
import path from "path";
import xmlbuilder from "xmlbuilder";
import { specialities } from "../lib/specialities.js";
import { cities } from "../lib/cities.js";

// Function to create slug from text
function createSlug(text) {
  return text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");
}

// Export the routes data for use in sitemap routes
export function getSitemapRoutes() {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL || "https://www.saaro.health";

  // Static routes
  const staticRoutes = [
    {
      url: baseUrl,
      lastModified: new Date().toISOString(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/aboutus`,
      lastModified: new Date().toISOString(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contactus`,
      lastModified: new Date().toISOString(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/servicespage`,
      lastModified: new Date().toISOString(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/testimonials`,
      lastModified: new Date().toISOString(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/costcalculate`,
      lastModified: new Date().toISOString(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date().toISOString(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: new Date().toISOString(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/careers`,
      lastModified: new Date().toISOString(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: new Date().toISOString(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date().toISOString(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date().toISOString(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/cookie-policy`,
      lastModified: new Date().toISOString(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];

  // Dynamic routes from specialities and cities
  const dynamicRoutes = [];
  specialities.forEach((speciality) => {
    cities.forEach((city) => {
      const specialitySlug = createSlug(speciality);
      const citySlug = createSlug(city);

      dynamicRoutes.push({
        url: `${baseUrl}/doctors/${specialitySlug}/${citySlug}`,
        lastModified: new Date().toISOString(),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    });
  });

  return [...staticRoutes, ...dynamicRoutes];
}

// export function generateSEOXml() {
//   const root = xmlbuilder.create("pages");

//   specialities.forEach((speciality) => {
//     cities.forEach((city) => {
//       const page = root.ele("page");

//       page.ele("metaTitle", `Best ${speciality} in ${city} – Saaro Health`);
//       page.ele(
//         "metaDescription",
//         `Book appointments for ${speciality} in ${city}. 100% Verified Doctors, Safe Surgeries, Cashless Insurance.`
//       );
//       page.ele(
//         "headerText",
//         `Top ${speciality} Services in ${city}`
//       );
//       page.ele(
//         "introParagraph",
//         `Need a trusted ${speciality} in ${city}? Saaro Health connects you with expert surgeons, modern clinics, and affordable care. Get detailed consultation and safe, same-day procedures.`
//       );
//     });
//   });

//   const xmlString = root.end({ pretty: true });

//   // save inside public folder so it's accessible via domain/seo.xml
//   const filePath = path.join(process.cwd(), "public", "sitemapp.xml");
//   fs.writeFileSync(filePath, xmlString, "utf-8");

//   console.log("seo.xml generated successfully!");
// }

export function generateSitemapXml() {
  // Create the root element with proper namespace
  const root = xmlbuilder.create("urlset", { encoding: "UTF-8" });
  root.att("xmlns", "http://www.sitemaps.org/schemas/sitemap/0.9");

  // Get all routes
  const allRoutes = getSitemapRoutes();

  // Add all routes to the XML
  allRoutes.forEach((route) => {
    const urlElement = root.ele("url");
    urlElement.ele("loc", route.url);
    urlElement.ele("lastmod", route.lastModified.split("T")[0]);
    urlElement.ele("changefreq", route.changeFrequency);
    urlElement.ele("priority", route.priority);
  });

  // Generate the XML string with proper formatting
  const xmlString = root.end({ pretty: true });

  // Save the sitemap.xml file in the public folder
  const filePath = path.join(process.cwd(), "public", "sitemap.xml");
  fs.writeFileSync(filePath, xmlString, "utf-8");

  console.log("sitemap.xml generated successfully!");
}
