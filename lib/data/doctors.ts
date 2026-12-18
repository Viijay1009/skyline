// Doctor profiles as published on skylinehealthcare.in (/doctors and /doctor/<slug>).
// Slugs match the original WordPress URLs so /doctor/<slug> can redirect one-to-one.
// `qualifications` is only filled where the original site states them; the rest are listed
// in WEBSITE_CONTENT_INVENTORY.md as information the hospital still needs to supply.

import type { DepartmentSlug } from "./departments";

export type Doctor = {
  slug: string;
  name: string;
  /** Short name used in running text, e.g. "Dr. Asvatha". */
  shortName: string;
  designation: string;
  department: DepartmentSlug;
  qualifications?: string;
  highlight?: string;
  photo: string;
  /** Focal point for object-position when cropping into cards. */
  focus?: string;
  bio: readonly string[];
  interests: readonly string[];
};

export const doctors: readonly Doctor[] = [
  {
    slug: "dr-asvatha-v-c",
    name: "Dr. Asvatha V C",
    shortName: "Dr. Asvatha",
    designation: "Consultant Neonatologist & Paediatrician",
    department: "paediatrics-neonatology",
    qualifications: "MD (Paediatrics), MRCPCH (UK), RCPCH Fellowship in Neonatology",
    highlight: "Trained in the United Kingdom",
    photo: "/images/doctors/dr-asvatha-v-c.webp",
    focus: "50% 30%",
    bio: [
      "Dr. Asvatha V. C. is a Consultant Neonatologist and Pediatrician with expertise in the care of newborns, premature infants, and children. She holds an MD in Pediatrics and is a Member of the Royal College of Paediatrics and Child Health (MRCPCH), UK. She has also completed a prestigious RCPCH Fellowship in Neonatology, further strengthening her expertise in neonatal intensive care.",
      "Currently serving as a NICU Consultant at Dr. Mehta's Hospital, Chetpet, Dr. Asvatha is dedicated to providing evidence-based, compassionate, and family-centered care.",
      "Known for her empathetic approach and commitment to clinical excellence, Dr. Asvatha believes in partnering with families to ensure the best possible outcomes for every child. She is passionate about staying up to date with the latest advances in neonatal and pediatric medicine and strives to deliver the highest standards of care to her patients.",
    ],
    interests: [
      "Critically ill and premature newborns",
      "Neonatal emergencies",
      "Developmental follow-up of high-risk infants",
      "Newborn nutrition",
      "General pediatric care",
    ],
  },
  {
    slug: "dr-niveditha-amilthan",
    name: "Dr. Niveditha Amilthan",
    shortName: "Dr. Niveditha",
    designation: "Consultant Gynecologist & Fertility Specialist",
    department: "obstetrics-gynaecology",
    photo: "/images/doctors/dr-niveditha-amilthan.webp",
    focus: "50% 25%",
    bio: [
      "Dr. Niveditha Amilthan is a Consultant Gynecologist and Fertility Specialist with expertise in the diagnosis and management of a wide range of women's health and reproductive conditions. She specializes in comprehensive gynecological care, fertility evaluation and treatment, high-risk pregnancies, and preventive women's healthcare, providing personalized care tailored to every stage of a woman's life.",
      "Currently serving as a Consultant Gynecologist and Fertility Specialist, Dr. Niveditha is dedicated to providing evidence-based, compassionate, and patient-centered care.",
      "Known for her compassionate approach and commitment to clinical excellence, Dr. Niveditha believes in educating and involving patients throughout their healthcare journey to achieve the best possible outcomes. She is passionate about staying updated with the latest advancements in gynecology and reproductive medicine and strives to deliver the highest standards of care to every patient.",
    ],
    interests: [
      "Infertility management",
      "Ovulation disorders",
      "Menstrual disorders",
      "Polycystic ovary syndrome (PCOS)",
      "Antenatal care",
      "High-risk pregnancy management",
      "Menopausal care",
      "Preventive gynecology",
      "Minimally invasive gynecological procedures",
    ],
  },
  {
    slug: "dr-amilthan-k",
    name: "Dr. Amilthan K",
    shortName: "Dr. Amilthan",
    designation: "Consultant General, Laparoscopic & Gastro Surgeon",
    department: "general-gi-surgery",
    photo: "/images/doctors/dr-amilthan-k.webp",
    focus: "50% 25%",
    bio: [
      "Dr. Amilthan K. is a Consultant General, Laparoscopic, and Gastro Surgeon with expertise in the diagnosis and surgical management of a wide range of general and gastrointestinal conditions. He specializes in minimally invasive laparoscopic procedures and advanced gastrointestinal surgeries, offering safe, effective, and patient-centered treatment for both routine and complex surgical disorders.",
      "Currently serving as a Consultant General, Laparoscopic, and Gastro Surgeon, Dr. Amilthan is dedicated to providing evidence-based, compassionate, and personalized surgical care.",
      "Known for his compassionate approach and commitment to surgical excellence, Dr. Amilthan believes in educating and involving patients throughout their treatment journey to achieve the best possible outcomes. He is passionate about staying updated with the latest advancements in general, laparoscopic, and gastrointestinal surgery and strives to deliver the highest standards of surgical care to every patient.",
    ],
    interests: [
      "Laparoscopic abdominal surgeries",
      "Gastrointestinal disorders",
      "Hernia repair",
      "Gallbladder surgery",
      "Appendicitis",
      "Colorectal procedures",
      "Emergency general surgery",
      "Comprehensive postoperative care",
    ],
  },
  {
    slug: "dr-vijay-balaji-m",
    name: "Dr. Vijay Balaji M",
    shortName: "Dr. Vijay Balaji",
    designation: "Consultant Gastroenterology, Hepatology & Therapeutic Endoscopy",
    department: "gastroenterology",
    photo: "/images/doctors/dr-vijay-balaji-m.webp",
    focus: "50% 25%",
    bio: [
      "Dr. Vijay Balaji M. is a Consultant Gastroenterologist, Hepatologist, and Therapeutic Endoscopist with expertise in the diagnosis and management of disorders affecting the digestive system, liver, pancreas, and biliary tract. He specializes in advanced gastrointestinal care, therapeutic endoscopic procedures, and comprehensive treatment for both common and complex digestive diseases.",
      "Currently serving as a Consultant Gastroenterologist, Hepatologist, and Therapeutic Endoscopist, Dr. Vijay Balaji is dedicated to providing evidence-based, compassionate, and patient-centered care.",
      "Known for his compassionate approach and commitment to clinical excellence, Dr. Vijay Balaji believes in educating and involving patients throughout their treatment journey to achieve the best possible outcomes. He is passionate about staying updated with the latest advancements in gastroenterology, hepatology, and therapeutic endoscopy and strives to deliver the highest standards of care to every patient.",
    ],
    interests: [
      "Liver diseases",
      "Gastrointestinal disorders",
      "Pancreatic and biliary conditions",
      "Diagnostic and therapeutic endoscopy",
      "Colonoscopy",
      "Gastrointestinal bleeding",
      "Inflammatory bowel disease",
      "Preventive digestive health care",
    ],
  },
  {
    slug: "dr-manoj",
    name: "Dr. Manoj",
    shortName: "Dr. Manoj",
    designation: "Consultant Orthopaedic Surgeon",
    department: "orthopaedics-trauma",
    photo: "/images/doctors/dr-manoj.webp",
    focus: "50% 20%",
    bio: [
      "Dr. Manoj is a Consultant Orthopaedic Surgeon with expertise in the diagnosis and treatment of a wide range of musculoskeletal conditions affecting the bones, joints, muscles, ligaments, and spine. He specializes in managing fractures, sports injuries, joint disorders, and degenerative conditions, providing comprehensive care to help patients regain mobility and improve their quality of life.",
      "Currently serving as a Consultant Orthopaedic Surgeon, Dr. Manoj is dedicated to providing evidence-based, compassionate, and patient-centered care.",
      "Known for his compassionate approach and commitment to clinical excellence, Dr. Manoj believes in educating and involving patients throughout their treatment journey to achieve the best possible outcomes. He is passionate about staying updated with the latest advancements in orthopaedic surgery and strives to deliver the highest standards of care to every patient.",
    ],
    interests: [
      "Fracture management",
      "Joint replacement surgery",
      "Arthroscopic procedures",
      "Sports injury treatment",
      "Trauma care",
      "Spine-related disorders",
      "Arthritis management",
      "Rehabilitation",
    ],
  },
  ...(
    [
      ["dr-senthil-mohan", "Dr. Senthil Mohan", "Dr. Senthil Mohan", "dr-senthil-mohan.webp", "50% 30%"],
      ["dr-siddharth", "Dr. Siddharth", "Dr. Siddharth", "dr-siddharth.webp", "50% 30%"],
      ["dr-abnish", "Dr. Abnish", "Dr. Abnish", "dr-abnish.webp", "50% 25%"],
      ["dr-saikarthik", "Dr. Saikarthik", "Dr. Saikarthik", "dr-saikarthik.webp", "50% 40%"],
    ] as const
  ).map(
    ([slug, name, shortName, file, focus]): Doctor => ({
      slug,
      name,
      shortName,
      designation: "Consultant Anesthesiologist",
      department: "anesthesiology",
      photo: `/images/doctors/${file}`,
      focus,
      // The original site publishes the same profile text for each anaesthesiologist.
      bio: [
        `${name} is a Consultant Anesthesiologist with expertise in providing safe, comprehensive, and patient-centered anesthesia care for a wide range of surgical and medical procedures. He specializes in perioperative care, pain management, critical care support, and ensuring patient safety before, during, and after surgery through evidence-based anesthetic practices.`,
        `Currently serving as a Consultant Anesthesiologist, ${shortName} is dedicated to delivering compassionate, high-quality anesthesia care tailored to the individual needs of every patient.`,
        `Known for his calm approach and commitment to clinical excellence, ${shortName} believes in prioritizing patient comfort, safety, and well-being throughout the surgical journey. He is passionate about staying updated with the latest advancements in anesthesiology and perioperative medicine and strives to provide the highest standards of care to every patient.`,
      ],
      interests: [
        "General and regional anesthesia",
        "Preoperative evaluation",
        "Postoperative pain management",
        "Critical care",
        "Emergency anesthesia",
        "Anesthesia for complex surgical procedures",
      ],
    }),
  ),
];

export const getDoctor = (slug: string) => doctors.find((d) => d.slug === slug);
export const getDoctorsByDepartment = (department: DepartmentSlug) =>
  doctors.filter((d) => d.department === department);
