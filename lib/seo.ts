import type { Metadata } from "next";
import { site } from "@/lib/data/site";
import { departments } from "@/lib/data/departments";
import type { Doctor } from "@/lib/data/doctors";
import { absoluteUrl } from "@/lib/utils";

const DEFAULT_OG = "/images/site/og-default.jpg";

/** Builds page metadata with a canonical URL and matching Open Graph / Twitter cards. */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article" | "profile";
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title: `${title} | ${site.name}`,
      description,
      siteName: site.name,
      locale: "en_IN",
      images: [image === DEFAULT_OG ? { url: image, width: 1200, height: 630, alt: site.name } : { url: image, alt: title }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [image] },
  };
}

const specialtyMap: Record<string, string> = {
  "obstetrics-gynaecology": "Obstetric",
  "paediatrics-neonatology": "Pediatric",
  gastroenterology: "Gastroenterologic",
  "general-gi-surgery": "Surgical",
  "orthopaedics-trauma": "Musculoskeletal",
  nephrology: "Renal",
  cardiology: "Cardiovascular",
  anesthesiology: "Anesthesia",
};

export const hospitalId = absoluteUrl("/#hospital");

export function hospitalSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Hospital", "MedicalOrganization"],
    "@id": hospitalId,
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/brand/skyline-logo-square.png"),
    image: absoluteUrl("/images/hero-frames/poster.jpg"),
    telephone: site.phone.main.e164,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: `${site.address.locality}, ${site.address.city}`,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    hasMap: site.maps.link,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    isAcceptingNewPatients: true,
    medicalSpecialty: Object.values(specialtyMap),
    availableService: departments.map((d) => ({
      "@type": "MedicalSpecialty",
      name: d.name,
      url: absoluteUrl(`/departments/${d.slug}`),
    })),
    contactPoint: [
      { "@type": "ContactPoint", telephone: site.phone.main.e164, contactType: "emergency", hoursAvailable: "Mo-Su 00:00-23:59" },
      { "@type": "ContactPoint", telephone: site.phone.teleConsultation.e164, contactType: "customer support", name: "Tele-consultation" },
    ],
    sameAs: [site.social.instagram, site.social.youtube],
  };
}

export function physicianSchema(doctor: Doctor, departmentName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": absoluteUrl(`/doctors/${doctor.slug}#physician`),
    name: doctor.name,
    jobTitle: doctor.designation,
    description: doctor.bio[0],
    image: absoluteUrl(doctor.photo),
    url: absoluteUrl(`/doctors/${doctor.slug}`),
    medicalSpecialty: specialtyMap[doctor.department],
    knowsAbout: doctor.interests,
    ...(doctor.qualifications ? { hasCredential: doctor.qualifications } : {}),
    worksFor: { "@id": hospitalId },
    hospitalAffiliation: { "@type": "Hospital", "@id": hospitalId, name: site.name },
    department: departmentName,
    telephone: site.phone.main.e164,
    address: { "@type": "PostalAddress", addressLocality: "Kolathur, Chennai", postalCode: site.address.postalCode, addressCountry: "IN" },
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}
