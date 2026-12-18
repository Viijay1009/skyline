// Facilities shown in Skyline's own facility tour video
// (wp-content/uploads/2026/01/Facility-Video-Dr.-Asvatha.V3.With-text-1.mp4).
// Each name matches the caption burned into the footage; images are frames extracted from it.
// Descriptions stay factual: they describe the area's purpose, not unverified equipment specs.

export type Facility = {
  slug: string;
  name: string;
  image: string;
  imageSmall: string;
  alt: string;
  description: string;
};

const frame = (name: string) => ({
  image: `/images/hero-frames/${name}.webp`,
  imageSmall: `/images/hero-frames/${name}-sm.webp`,
});

export const facilities: readonly Facility[] = [
  {
    slug: "nicu",
    name: "Level 3 Neonatal ICU",
    ...frame("nicu"),
    alt: "Neonatal intensive care unit at Skyline Healthcare with radiant warmers and monitoring equipment",
    description:
      "Our pride is the 15-bedded Level 3 Neonatal ICU, equipped to handle the most delicate and high-risk newborns with round-the-clock expertise.",
  },
  {
    slug: "labour-room",
    name: "Labour Room",
    ...frame("labour-room"),
    alt: "Labour room at Skyline Healthcare with delivery bed and medical gas outlets",
    description:
      "A dedicated labour room for normal and assisted deliveries, with continuous fetal monitoring and immediate newborn care close at hand.",
  },
  {
    slug: "operation-theatre",
    name: "Operation Theatre",
    ...frame("operation-theatre"),
    alt: "Operation theatre at Skyline Healthcare with anaesthesia workstation, monitors and surgical lights",
    description:
      "The operation theatre supports obstetric, general, laparoscopic and orthopaedic procedures, with anaesthesia care and intraoperative monitoring.",
  },
  {
    slug: "recovery-ward",
    name: "Pre-op / Post-op Recovery",
    ...frame("recovery-ward"),
    alt: "Pre-operative and post-operative recovery area with beds and patient monitors",
    description: "A monitored recovery area where patients are prepared before surgery and observed closely afterwards.",
  },
  {
    slug: "inpatient-room",
    name: "Inpatient Rooms",
    ...frame("inpatient-room"),
    alt: "Inpatient room at Skyline Healthcare with a hospital bed and soft botanical wallpaper",
    description: "Calm, clean inpatient rooms for mothers, children and adults, supported by 24/7 inpatient services.",
  },
  {
    slug: "monitoring-area",
    name: "Monitoring Area",
    ...frame("monitoring-area"),
    alt: "Monitoring area with diagnostic and cardiac monitoring equipment",
    description: "Monitoring and diagnostic equipment kept ready for assessments across specialities.",
  },
  {
    slug: "reception",
    name: "Front Reception",
    ...frame("reception"),
    alt: "Front reception desk at Skyline Healthcare with the Skyline name in gold lettering",
    description: "Our front reception is where every visit begins — appointments, admissions and enquiries, around the clock.",
  },
  {
    slug: "waiting-area",
    name: "Waiting Area",
    ...frame("waiting-area"),
    alt: "Comfortable waiting area with upholstered chairs and warm lighting",
    description: "A comfortable, well-lit waiting area for patients and families.",
  },
  {
    slug: "pharmacy",
    name: "Pharmacy",
    ...frame("pharmacy"),
    alt: "In-house pharmacy shelves stocked with medicines",
    description: "An in-house pharmacy so prescriptions can be collected before you leave.",
  },
];

export const getFacility = (slug: string) => facilities.find((f) => f.slug === slug);
