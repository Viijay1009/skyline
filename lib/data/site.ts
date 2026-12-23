// Verified hospital information, sourced from skylinehealthcare.in (inspected December 2026).
// See WEBSITE_CONTENT_INVENTORY.md for the source of every value. Do not add unverified claims here.

export const site = {
  name: "Skyline Healthcare",
  legalName: "Skyline Healthcare",
  tagline: "Infinite Care",
  motto: "Trust Us with Your Health",
  headline: "Comprehensive Healthcare, Delivered with Compassion",
  mission:
    "At Skyline Healthcare, we believe every life deserves the best start and every patient deserves compassionate, expert care.",
  description:
    "Skyline Healthcare is a 50-bedded maternity and children’s hospital in Kolathur, Chennai, with a 15-bedded Level 3 Neonatal ICU and 24/7 inpatient and emergency care.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://skylinehealthcare.in",
  phone: {
    main: { display: "90805 20121", href: "tel:+919080520121", e164: "+919080520121" },
    teleConsultation: { display: "+91 87540 83522", href: "tel:+918754083522", e164: "+918754083522" },
  },
  email: "Skylinehealthcarekolathur@gmail.com",
  hours: "Open 24 hours",
  address: {
    line1: "Second Floor, Plot No. 2, Paper Mills Road",
    line2: "Below Mega Mart, Velavan Nagar",
    locality: "Kolathur",
    city: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600099",
    country: "IN",
    full: "Second Floor, Plot No. 2, Paper Mills Road, below Mega Mart, Velavan Nagar, Kolathur, Chennai, India 600099",
  },
  maps: {
    link: "https://maps.app.goo.gl/UKbtG7p3dXHSTXC49",
    embed:
      "https://maps.google.com/maps?q=Skyline%20Healthcare%2C%20Paper%20Mills%20Road%2C%20Velavan%20Nagar%2C%20Kolathur%2C%20Chennai%20600099&t=m&z=15&output=embed&iwloc=near",
  },
  social: {
    instagram: "https://www.instagram.com/skyline.healthcare/",
    youtube: "https://www.youtube.com/@SkylineHealthcare",
  },
} as const;

/** Facts stated on the current Skyline website. Every figure here is verified. */
export const stats = [
  { value: 50, suffix: "", label: "Bedded maternity & children’s hospital" },
  { value: 15, suffix: "", label: "Bedded Level 3 Neonatal ICU" },
  { value: 24, suffix: "/7", label: "Inpatient services & emergency care" },
  { value: 8, suffix: "", label: "Medical specialities under one roof" },
] as const;

export const roundTheClock =
  "We are committed to being there when you need us most — offering 24/7 inpatient services and emergency care for pregnant women, sick newborns, children, and gastrointestinal emergencies.";

/** skylinehealthcare.in, "Our Values" (the live site says "Skyline Clinic"; the hospital's name is used here). */
export const valuesIntro =
  "At Skyline Healthcare, our core values guide everything we do. We are committed to delivering safe, ethical, and compassionate healthcare while maintaining the highest standards of medical excellence. Every patient is treated with dignity, respect, and personalized attention.";

export const values = [
  {
    title: "Compassion",
    body: "We care for every patient with empathy, kindness, and understanding. Our team ensures emotional support alongside medical treatment, because true healing begins with compassion.",
  },
  {
    title: "Integrity",
    body: "We practice honest, transparent, and ethical healthcare. Patients can trust us to provide accurate information, clear communication, and treatment decisions that prioritize their well-being.",
  },
  {
    title: "Excellence",
    body: "We strive for clinical excellence through advanced medical technology, continuous learning, and a highly skilled team dedicated to achieving the best possible outcomes.",
  },
] as const;

export const reasonsToChoose = [
  "Experienced Medical Professionals",
  "Comprehensive Healthcare Services",
  "State-of-the-Art Facilities",
  "Patient-Centered Care",
  "Affordable and Transparent Pricing",
  "Convenient Appointment Scheduling",
  "Compassionate and Friendly Staff",
] as const;

export const whyChooseIntro = [
  "At Skyline Healthcare, your health and comfort are our top priorities. We combine experienced medical professionals, advanced technology, and a patient-centered approach to deliver reliable and compassionate healthcare.",
  "From accurate diagnosis to personalized treatment and continuous follow-up care, we stand by you at every stage of your health journey — ensuring safety, transparency, and excellence in everything we do.",
] as const;

/** Testimonials as published on skylinehealthcare.in. */
export const testimonials = [
  {
    quote:
      "I had an excellent experience at Skyline Healthcare. The doctors explained every step of my treatment clearly, and the nursing staff were incredibly caring throughout my stay. The facilities were clean, well-organized, and I felt genuinely looked after. I highly recommend Skyline Healthcare to anyone seeking quality medical care.",
    author: "Priya R.",
  },
  {
    quote:
      "From my first consultation to my discharge, the entire team at Skyline Healthcare was professional and compassionate. The doctors took time to answer all my questions, and the treatment was smooth and efficient. I'm grateful for the exceptional care and support I received.",
    author: "Arun Kumar S.",
  },
  {
    quote:
      "Our family has been visiting Skyline Healthcare for regular check-ups and specialist consultations. The hospital maintains high standards of hygiene, the appointments are well managed, and the medical staff are always friendly and attentive. We are very satisfied with the care and services provided.",
    author: "Meena Lakshmi",
  },
] as const;

export type NavItem = { label: string; href: string; children?: readonly NavItem[] };

export const mainNav: readonly NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Departments", href: "/departments" },
  { label: "Doctors", href: "/doctors" },
  { label: "Facilities", href: "/facilities" },
  { label: "Health Library", href: "/blogs" },
  { label: "Contact", href: "/contact" },
];
