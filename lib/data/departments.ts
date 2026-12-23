// Department content as published on skylinehealthcare.in/services/<slug>/.
// Service lists are reproduced from the original pages; only formatting has changed.

export const departmentSlugs = [
  "obstetrics-gynaecology",
  "paediatrics-neonatology",
  "gastroenterology",
  "general-gi-surgery",
  "orthopaedics-trauma",
  "nephrology",
  "cardiology",
  "anesthesiology",
] as const;

export type DepartmentSlug = (typeof departmentSlugs)[number];

export type ServiceGroup = { title: string; description?: string; items: readonly string[] };

export type Department = {
  slug: DepartmentSlug;
  name: string;
  /** One-line summary used on cards (from the original services grid). */
  summary: string;
  tagline: string;
  intro: readonly string[];
  closing: string;
  image: string;
  imageAlt: string;
  /** The page-hero photo: the department’s own high-resolution image (Real-ESRGAN upscale). */
  heroImage: string;
  heroAlt: string;
  serviceGroups: readonly ServiceGroup[];
  conditions?: readonly string[];
  diagnostics?: readonly string[];
  /** Facility slugs (lib/data/facilities.ts) relevant to this department. */
  facilities: readonly string[];
  /** Emergency cover stated on the original site (24/7 for pregnant women, newborns, children, GI). */
  emergency?: string;
};

const deptImage = (slug: DepartmentSlug) => `/images/departments/${slug}.webp`;

export const departments: readonly Department[] = [
  {
    slug: "obstetrics-gynaecology",
    name: "Obstetrics & Gynaecology",
    summary:
      "Provides complete care for women including pregnancy management, childbirth, menstrual issues, infertility treatment, and overall reproductive health.",
    tagline: "Comprehensive Women’s Healthcare at Every Stage of Life",
    intro: [
      "At Skyline Healthcare, our Obstetrics & Gynaecology department is dedicated to providing compassionate, personalized, and evidence-based care for women of all ages. From adolescence and reproductive health to pregnancy, childbirth, menopause, and beyond, our experienced specialists offer comprehensive medical and surgical care in a safe and comfortable environment.",
      "Our team combines advanced technology with a patient-centered approach to ensure the highest standards of care for every woman.",
    ],
    closing:
      "Our obstetricians provide complete maternity care, ensuring the health and well-being of both mother and child throughout pregnancy.",
    image: deptImage("obstetrics-gynaecology"),
    imageAlt: "Obstetrician performing an ultrasound for an expectant mother",
    heroImage: deptImage("obstetrics-gynaecology"),
    heroAlt: "Obstetrician performing an ultrasound for an expectant mother",
    emergency: "24/7 inpatient and emergency care for pregnant women.",
    serviceGroups: [
      {
        title: "Obstetrics",
        description:
          "Our obstetricians provide complete maternity care, ensuring the health and well-being of both mother and child throughout pregnancy.",
        items: [
          "Preconception Counseling",
          "Antenatal (Prenatal) Check-ups",
          "Routine Pregnancy Monitoring",
          "High-Risk Pregnancy Management",
          "Fetal Growth & Well-being Assessment",
          "Pregnancy Nutrition & Lifestyle Guidance",
          "Vaccinations During Pregnancy",
        ],
      },
      {
        title: "Labour & Delivery",
        items: [
          "Normal Vaginal Delivery",
          "Painless Labour (Epidural Delivery)",
          "Assisted Vaginal Delivery",
          "Caesarean Section (C-Section)",
          "Emergency Obstetric Care",
          "Continuous Fetal Monitoring",
          "Immediate Newborn Care",
        ],
      },
      {
        title: "Postnatal Care",
        items: [
          "Mother’s Recovery Monitoring",
          "Breastfeeding Support & Counseling",
          "Postpartum Health Check-ups",
          "Family Planning Advice",
          "Emotional and Mental Wellness Support",
        ],
      },
      {
        title: "General Gynaecology",
        description:
          "We provide diagnosis and treatment for a wide range of women’s health conditions using both medical and minimally invasive surgical approaches.",
        items: [
          "Irregular Menstrual Cycles",
          "Heavy or Painful Periods",
          "Pelvic Pain",
          "Vaginal Infections",
          "Urinary Tract Infections (UTIs)",
          "Abnormal Vaginal Discharge",
          "Adolescent Gynaecological Care",
        ],
      },
      {
        title: "Fertility & Reproductive Health",
        items: [
          "Fertility Evaluation",
          "PCOS Management",
          "Ovulation Disorders",
          "Hormonal Assessment",
          "Preconception Counseling",
          "Recurrent Pregnancy Loss Evaluation",
        ],
      },
      {
        title: "Menopause Care",
        items: [
          "Menopause Counseling",
          "Hormonal Therapy",
          "Osteoporosis Prevention",
          "Management of Hot Flashes and Other Symptoms",
        ],
      },
      {
        title: "Family Planning Services",
        items: [
          "Contraceptive Counseling",
          "IUCD (Copper-T) Insertion & Removal",
          "Injectable Contraceptives",
          "Permanent Family Planning Procedures",
        ],
      },
      {
        title: "Advanced Gynaecological Procedures",
        description:
          "Our specialists perform advanced minimally invasive surgeries that promote quicker recovery and reduced postoperative discomfort.",
        items: [
          "Laparoscopic Gynaecological Surgery",
          "Hysteroscopy",
          "Fibroid Removal Surgery",
          "Ovarian Cyst Surgery",
          "Hysterectomy",
          "Endometriosis Surgery",
          "Cervical Procedures",
          "Dilatation & Curettage (D&C)",
        ],
      },
    ],
    conditions: [
      "Polycystic Ovary Syndrome (PCOS)",
      "Uterine Fibroids",
      "Endometriosis",
      "Ovarian Cysts",
      "Menstrual Disorders",
      "Infertility",
      "Cervical Abnormalities",
      "Pelvic Inflammatory Disease (PID)",
      "High-Risk Pregnancy",
      "Gestational Diabetes",
      "Pregnancy-Induced Hypertension",
      "Menopause-Related Conditions",
      "Recurrent Miscarriages",
    ],
    diagnostics: [
      "Pregnancy Ultrasound",
      "Pelvic Ultrasound",
      "Fetal Monitoring",
      "Pap Smear Screening",
      "HPV Testing",
      "Hormonal Profile Testing",
      "Blood & Urine Investigations",
      "Colposcopy",
      "Biopsy Procedures",
    ],
    facilities: ["labour-room", "operation-theatre", "recovery-ward", "inpatient-room"],
  },
  {
    slug: "paediatrics-neonatology",
    name: "Paediatrics & Neonatology",
    summary:
      "Offers specialized medical care for infants, newborns, children, and adolescents including vaccinations and growth monitoring.",
    tagline: "Expert, family-centred care from the very first breath",
    intro: [
      "At Skyline Healthcare, our Paediatrics & Neonatology Department provides comprehensive medical care for newborns, infants, children, and adolescents. Our experienced paediatricians and neonatologists focus on preventive, diagnostic, and specialized treatments to support healthy growth and development from birth through adolescence.",
      "We offer compassionate, family-centered care using advanced medical technology to ensure the best possible outcomes for every child.",
    ],
    closing:
      "At Skyline Healthcare, we are committed to providing comprehensive paediatric and neonatal services that promote healthy growth, early diagnosis, timely treatment, and lifelong well-being for every child.",
    image: deptImage("paediatrics-neonatology"),
    imageAlt: "Newborn baby holding a caregiver’s finger in a neonatal unit",
    heroImage: "/images/departments/paediatrics-neonatology-banner.webp",
    heroAlt: "Newborn baby holding a caregiver’s finger in a neonatal unit",
    emergency: "24/7 inpatient and emergency care for sick newborns and children.",
    serviceGroups: [
      {
        title: "Paediatric Services",
        items: [
          "Newborn and Infant Health Check-ups",
          "Routine Child Health Assessments",
          "Growth and Development Monitoring",
          "Nutrition and Feeding Guidance",
          "Adolescent Health Care",
          "Preventive Healthcare Services",
        ],
      },
      {
        title: "Vaccination & Immunization",
        items: [
          "National Immunization Schedule",
          "Optional Vaccinations",
          "Catch-up Immunization Programs",
          "Travel Vaccinations",
          "Vaccine Counseling",
        ],
      },
      {
        title: "Diagnosis & Treatment of Childhood Illnesses",
        items: [
          "Fever Management",
          "Respiratory Infections",
          "Ear, Nose & Throat Infections",
          "Viral and Bacterial Infections",
          "Gastrointestinal Disorders",
          "Allergies and Asthma",
          "Skin Disorders",
          "Urinary Tract Infections",
        ],
      },
      {
        title: "Developmental & Behavioural Care",
        items: [
          "Developmental Screening",
          "Speech and Language Assessment",
          "Learning and Behavioural Evaluations",
          "Autism Screening",
          "ADHD Assessment",
          "Growth Delay Evaluation",
        ],
      },
      {
        title: "Emergency Paediatric Care",
        items: [
          "Emergency Medical Assessment",
          "Acute Infection Management",
          "Dehydration Treatment",
          "Injury and Trauma Care",
          "Seizure Management",
          "Poisoning and Emergency Stabilization",
        ],
      },
      {
        title: "Newborn Care",
        description:
          "Our Neonatology team provides specialized care for newborn babies, including premature and critically ill infants, ensuring round-the-clock monitoring and expert medical support.",
        items: [
          "Routine Newborn Examination",
          "Newborn Screening",
          "Breastfeeding Support",
          "Jaundice Evaluation and Treatment",
          "Neonatal Infection Management",
          "Newborn Nutrition Guidance",
        ],
      },
      {
        title: "Neonatal Intensive Care (NICU)",
        items: [
          "Care for Premature Babies",
          "Low Birth Weight Baby Management",
          "Respiratory Support",
          "Neonatal Ventilator Care",
          "Advanced Monitoring",
          "Intravenous Nutrition",
          "Infection Prevention and Treatment",
        ],
      },
      {
        title: "High-Risk Newborn Care",
        items: [
          "Birth Asphyxia Management",
          "Neonatal Sepsis Treatment",
          "Congenital Disorder Evaluation",
          "Neonatal Respiratory Distress Management",
          "Blood Sugar Monitoring",
          "Temperature Regulation",
        ],
      },
      {
        title: "Specialized Paediatric Services",
        items: [
          "Childhood Asthma Management",
          "Allergy Evaluation and Treatment",
          "Paediatric Endocrinology Care",
          "Childhood Obesity Management",
          "Paediatric Infectious Disease Care",
          "Nutritional Counseling",
          "Chronic Disease Management",
          "School Health Assessments",
          "Health Certificates and Medical Fitness Evaluation",
        ],
      },
      {
        title: "Preventive Child Healthcare",
        items: [
          "Regular Well-Baby Clinics",
          "Growth and Development Tracking",
          "Nutritional Assessment",
          "Parenting Guidance",
          "Breastfeeding Counseling",
          "Childhood Health Education",
          "Preventive Health Screenings",
          "Lifestyle and Wellness Counseling",
        ],
      },
    ],
    diagnostics: [
      "Newborn Screening Tests",
      "Developmental Assessments",
      "Growth Monitoring",
      "Laboratory Investigations",
      "Allergy Testing",
      "Blood and Urine Tests",
      "Imaging Services (Ultrasound, X-ray)",
      "Hearing Screening",
      "Vision Screening",
    ],
    facilities: ["nicu", "labour-room", "inpatient-room", "monitoring-area"],
  },
  {
    slug: "gastroenterology",
    name: "Gastroenterology",
    summary:
      "Diagnosis and treatment of digestive system disorders including liver, stomach, intestine, and pancreatic conditions.",
    tagline: "Digestive, liver and endoscopic care, personalised for every patient",
    intro: [
      "At Skyline Healthcare, our Gastroenterology Department provides comprehensive diagnosis, treatment, and preventive care for disorders affecting the digestive system, including the oesophagus, stomach, liver, pancreas, gallbladder, small intestine, colon, and rectum. Our experienced gastroenterologists use advanced diagnostic techniques and minimally invasive procedures to deliver personalized care for patients of all ages.",
      "We focus on early diagnosis, effective treatment, and long-term management to help patients achieve better digestive health and improved quality of life.",
    ],
    closing:
      "At Skyline Healthcare, our Gastroenterology team is dedicated to delivering comprehensive digestive healthcare through accurate diagnosis, advanced treatment options, and personalized care, helping patients maintain lifelong digestive wellness.",
    image: deptImage("gastroenterology"),
    imageAlt: "Gastroenterologist reviewing notes beside an illustration of the stomach",
    heroImage: deptImage("gastroenterology"),
    heroAlt: "Gastroenterologist reviewing notes beside an illustration of the stomach",
    emergency: "24/7 emergency care for gastrointestinal emergencies.",
    serviceGroups: [
      {
        title: "General Gastroenterology Care",
        items: [
          "Digestive Health Consultation",
          "Acid Reflux (GERD) Management",
          "Gastritis Treatment",
          "Peptic Ulcer Disease Management",
          "Indigestion and Bloating Evaluation",
          "Abdominal Pain Assessment",
        ],
      },
      {
        title: "Liver Care (Hepatology)",
        items: [
          "Fatty Liver Disease Management",
          "Hepatitis Diagnosis and Treatment",
          "Liver Cirrhosis Care",
          "Jaundice Evaluation",
          "Alcohol-Related Liver Disease Management",
          "Liver Function Assessment",
        ],
      },
      {
        title: "Pancreatic & Gallbladder Care",
        items: [
          "Pancreatitis Treatment",
          "Gallstone Evaluation",
          "Gallbladder Disease Management",
          "Bile Duct Disorder Evaluation",
          "Pancreatic Disorder Assessment",
        ],
      },
      {
        title: "Intestinal & Colon Care",
        items: [
          "Inflammatory Bowel Disease (IBD) Management",
          "Irritable Bowel Syndrome (IBS) Treatment",
          "Constipation Management",
          "Diarrhoea Evaluation",
          "Colon Polyp Detection",
          "Rectal Bleeding Assessment",
        ],
      },
      {
        title: "Advanced Endoscopy Services",
        items: [
          "Upper Gastrointestinal Endoscopy",
          "Colonoscopy",
          "Sigmoidoscopy",
          "Diagnostic Endoscopic Procedures",
          "Therapeutic Endoscopy",
          "Foreign Body Removal",
          "Endoscopic Biopsy",
        ],
      },
      {
        title: "Preventive Digestive Healthcare",
        items: [
          "Digestive Health Screening",
          "Colon Cancer Screening",
          "Lifestyle & Dietary Counseling",
          "Weight Management Guidance",
          "Liver Health Assessment",
          "Nutrition Counseling",
          "Regular Health Check-ups",
          "Preventive Gastrointestinal Screening",
        ],
      },
    ],
    conditions: [
      "Acid Reflux (GERD)",
      "Gastritis",
      "Peptic Ulcers",
      "Fatty Liver Disease",
      "Hepatitis",
      "Liver Cirrhosis",
      "Gallstones",
      "Pancreatitis",
      "Irritable Bowel Syndrome (IBS)",
      "Inflammatory Bowel Disease (IBD)",
      "Constipation",
      "Chronic Diarrhoea",
      "Colon Polyps",
      "Gastrointestinal Bleeding",
    ],
    diagnostics: [
      "Upper GI Endoscopy",
      "Colonoscopy",
      "Liver Function Tests",
      "Pancreatic Function Tests",
      "Abdominal Ultrasound",
      "CT Scan & MRI Evaluation",
      "Blood Investigations",
      "Stool Analysis",
      "Biopsy Procedures",
    ],
    facilities: ["monitoring-area", "recovery-ward", "inpatient-room"],
  },
  {
    slug: "general-gi-surgery",
    name: "General & GI Surgery",
    summary:
      "Performs advanced surgical procedures for abdominal, gastrointestinal, hernia, appendix, and other general surgical conditions.",
    tagline: "Advanced open and laparoscopic surgery with faster recovery",
    intro: [
      "At Skyline Healthcare, our General & GI Surgery Department offers comprehensive surgical care for a wide range of conditions affecting the digestive system, abdominal organs, soft tissues, and other general surgical disorders. Our experienced surgeons use advanced minimally invasive and conventional surgical techniques to ensure safe procedures, faster recovery, and improved patient outcomes.",
      "We provide personalized surgical care, from diagnosis and pre-operative evaluation to surgery and post-operative rehabilitation, ensuring the highest standards of patient safety and comfort.",
    ],
    closing:
      "At Skyline Healthcare, our General & GI Surgery team is committed to providing advanced surgical care through precise diagnosis, modern surgical techniques, and comprehensive post-operative support, ensuring safe treatment and faster recovery for every patient.",
    image: deptImage("general-gi-surgery"),
    imageAlt: "Surgical team operating with patient monitoring in place",
    heroImage: deptImage("general-gi-surgery"),
    heroAlt: "Surgical team operating with patient monitoring in place",
    emergency: "24/7 emergency care for gastrointestinal emergencies.",
    serviceGroups: [
      {
        title: "General Surgery",
        items: [
          "Hernia Repair Surgery",
          "Appendix Surgery (Appendectomy)",
          "Gallbladder Surgery (Cholecystectomy)",
          "Breast Lump Evaluation & Surgery",
          "Thyroid Surgery",
          "Pilonidal Sinus Surgery",
          "Abscess Drainage",
          "Soft Tissue & Skin Lesion Removal",
        ],
      },
      {
        title: "Gastrointestinal (GI) Surgery",
        items: [
          "Stomach Surgery",
          "Small Intestine Surgery",
          "Colon & Rectal Surgery",
          "Gastrointestinal Tumour Surgery",
          "Bowel Obstruction Surgery",
          "Perforation Repair Surgery",
          "Emergency GI Surgery",
        ],
      },
      {
        title: "Liver, Gallbladder & Pancreatic Surgery",
        items: [
          "Gallstone Surgery",
          "Bile Duct Surgery",
          "Liver Cyst Surgery",
          "Liver Tumour Surgery",
          "Pancreatic Surgery",
          "Complex Hepatobiliary Procedures",
        ],
      },
      {
        title: "Minimally Invasive (Laparoscopic) Surgery",
        items: [
          "Laparoscopic Hernia Repair",
          "Laparoscopic Appendix Surgery",
          "Laparoscopic Gallbladder Removal",
          "Laparoscopic GI Procedures",
          "Diagnostic Laparoscopy",
          "Advanced Minimally Invasive Surgery",
        ],
      },
      {
        title: "Emergency Surgical Care",
        items: [
          "Emergency Appendectomy",
          "Emergency Hernia Surgery",
          "Trauma & Abdominal Injury Management",
          "Acute Gallbladder Disease Surgery",
          "Intestinal Perforation Surgery",
          "Emergency Bowel Surgery",
        ],
      },
      {
        title: "Post-Surgical Care & Rehabilitation",
        items: [
          "Wound Care Management",
          "Pain Management",
          "Nutritional Counseling",
          "Physiotherapy Guidance",
          "Recovery Monitoring",
          "Long-term Follow-up Care",
        ],
      },
    ],
    conditions: [
      "Hernias",
      "Appendicitis",
      "Gallstones",
      "Acute & Chronic Cholecystitis",
      "Gastrointestinal Bleeding",
      "Bowel Obstruction",
      "Colorectal Disorders",
      "Gastrointestinal Tumours",
      "Liver Disorders Requiring Surgery",
      "Pancreatic Disorders",
      "Thyroid Disorders",
      "Breast Lumps",
      "Pilonidal Sinus",
      "Soft Tissue Swellings",
    ],
    diagnostics: [
      "Comprehensive Surgical Consultation",
      "Ultrasound Evaluation",
      "CT Scan & MRI Assessment",
      "Endoscopy & Colonoscopy Coordination",
      "Laboratory Investigations",
      "Biopsy Procedures",
      "Pre-operative Health Assessment",
      "Post-operative Follow-up Care",
    ],
    facilities: ["operation-theatre", "recovery-ward", "inpatient-room"],
  },
  {
    slug: "orthopaedics-trauma",
    name: "Orthopaedics & Trauma",
    summary: "Provides treatment for bone, joint, spine problems, fractures, sports injuries, and trauma care.",
    tagline: "Restoring mobility, relieving pain, returning you to life",
    intro: [
      "At Skyline Healthcare, our Orthopaedics & Trauma Department provides comprehensive care for disorders and injuries affecting the bones, joints, muscles, ligaments, tendons, and spine. Our experienced orthopaedic surgeons and trauma specialists offer advanced medical and surgical treatments to restore mobility, relieve pain, and improve quality of life.",
      "From sports injuries and fractures to joint replacement and complex trauma care, we deliver personalized treatment using modern techniques and state-of-the-art technology.",
    ],
    closing:
      "At Skyline Healthcare, our Orthopaedics & Trauma team is dedicated to delivering advanced bone, joint, and trauma care through accurate diagnosis, modern surgical techniques, and comprehensive rehabilitation, helping patients recover faster and regain an active lifestyle.",
    image: deptImage("orthopaedics-trauma"),
    imageAlt: "Orthopaedic specialist examining a patient’s ankle",
    heroImage: deptImage("orthopaedics-trauma"),
    heroAlt: "Orthopaedic specialist examining a patient’s ankle",
    serviceGroups: [
      {
        title: "General Orthopaedic Care",
        items: [
          "Bone and Joint Consultation",
          "Arthritis Management",
          "Joint Pain Evaluation",
          "Muscle and Tendon Injury Treatment",
          "Ligament Injury Management",
          "Sports Injury Care",
        ],
      },
      {
        title: "Trauma & Fracture Care",
        items: [
          "Emergency Fracture Management",
          "Complex Trauma Care",
          "Dislocation Treatment",
          "Bone Fracture Fixation",
          "Pelvic Fracture Management",
          "Polytrauma Care",
        ],
      },
      {
        title: "Joint Replacement Surgery",
        items: [
          "Total Knee Replacement",
          "Total Hip Replacement",
          "Partial Joint Replacement",
          "Revision Joint Replacement Surgery",
          "Minimally Invasive Joint Replacement",
        ],
      },
      {
        title: "Arthroscopy & Sports Medicine",
        items: [
          "Knee Arthroscopy",
          "Shoulder Arthroscopy",
          "Ligament Reconstruction (ACL/PCL)",
          "Meniscus Repair",
          "Cartilage Repair Procedures",
          "Sports Injury Rehabilitation",
        ],
      },
      {
        title: "Spine Care",
        items: [
          "Back Pain Management",
          "Neck Pain Treatment",
          "Slipped Disc Evaluation",
          "Spinal Fracture Management",
          "Degenerative Spine Disorder Care",
        ],
      },
      {
        title: "Rehabilitation & Recovery",
        items: [
          "Post-operative Rehabilitation",
          "Physiotherapy Guidance",
          "Pain Management",
          "Mobility Restoration Programs",
          "Strengthening Exercises",
          "Fall Prevention Counseling",
        ],
      },
    ],
    conditions: [
      "Bone Fractures",
      "Joint Arthritis",
      "Sports Injuries",
      "Ligament Tears",
      "Meniscus Injuries",
      "Shoulder Dislocation",
      "Hip Disorders",
      "Knee Disorders",
      "Back and Neck Pain",
      "Osteoporosis",
      "Tendon Injuries",
      "Carpal Tunnel Syndrome",
      "Bone Infections",
      "Traumatic Orthopaedic Injuries",
    ],
    diagnostics: [
      "Orthopaedic Consultation",
      "Digital X-ray",
      "MRI Scan",
      "CT Scan",
      "Bone Density Scan (DEXA)",
      "Ultrasound for Musculoskeletal Injuries",
      "Laboratory Investigations",
      "Pre-operative Assessment",
    ],
    facilities: ["operation-theatre", "recovery-ward", "inpatient-room"],
  },
  {
    slug: "nephrology",
    name: "Nephrology",
    summary: "Specialized care for kidney diseases, dialysis management, and treatment of urinary-related disorders.",
    tagline: "Preserving kidney function through early, expert care",
    intro: [
      "At Skyline Healthcare, our Nephrology Department provides comprehensive care for patients with kidney diseases and disorders of the urinary system. Our experienced nephrologists specialize in the prevention, diagnosis, treatment, and long-term management of both acute and chronic kidney conditions using advanced diagnostic techniques and evidence-based treatment approaches.",
      "We are committed to preserving kidney function, managing complications, and improving the quality of life for patients through personalized care and multidisciplinary support.",
    ],
    closing:
      "At Skyline Healthcare, our Nephrology team is dedicated to delivering comprehensive kidney care through early diagnosis, advanced treatment options, and continuous patient support, helping individuals maintain optimal kidney health and overall well-being.",
    image: deptImage("nephrology"),
    imageAlt: "Clinician holding an anatomical model of a kidney",
    heroImage: deptImage("nephrology"),
    heroAlt: "Clinician holding an anatomical model of a kidney",
    serviceGroups: [
      {
        title: "General Kidney Care",
        items: [
          "Comprehensive Kidney Health Evaluation",
          "Chronic Kidney Disease (CKD) Management",
          "Acute Kidney Injury Treatment",
          "Hypertension-Related Kidney Care",
          "Diabetic Kidney Disease Management",
          "Electrolyte Disorder Management",
        ],
      },
      {
        title: "Dialysis Services",
        items: [
          "Hemodialysis",
          "Peritoneal Dialysis",
          "Emergency Dialysis",
          "Long-term Dialysis Care",
          "Dialysis Access Evaluation",
          "Dialysis Patient Monitoring",
        ],
      },
      {
        title: "Kidney Stone Management",
        items: [
          "Kidney Stone Evaluation",
          "Medical Management of Kidney Stones",
          "Prevention of Stone Recurrence",
          "Metabolic Stone Evaluation",
          "Dietary Counseling for Stone Prevention",
        ],
      },
      {
        title: "Hypertension & Renal Disorders",
        items: [
          "Resistant Hypertension Management",
          "Secondary Hypertension Evaluation",
          "Glomerular Disease Management",
          "Nephrotic Syndrome Treatment",
          "Urinary Protein Evaluation",
        ],
      },
      {
        title: "Preventive Kidney Care",
        items: [
          "Kidney Health Screening",
          "Diabetes & Hypertension Management",
          "Dietary & Nutrition Counseling",
          "Fluid Management Guidance",
          "Lifestyle Modification Programs",
          "Regular Kidney Function Monitoring",
        ],
      },
    ],
    conditions: [
      "Chronic Kidney Disease (CKD)",
      "Acute Kidney Injury (AKI)",
      "Kidney Stones",
      "Diabetic Kidney Disease",
      "High Blood Pressure Affecting the Kidneys",
      "Glomerulonephritis",
      "Nephrotic Syndrome",
      "Urinary Tract Infections (UTIs)",
      "Electrolyte Imbalances",
      "Polycystic Kidney Disease",
      "Proteinuria",
      "Hematuria (Blood in Urine)",
    ],
    diagnostics: [
      "Kidney Function Tests",
      "Urine Analysis",
      "Blood Investigations",
      "Electrolyte Assessment",
      "Ultrasound of Kidneys & Urinary Tract",
      "CT Scan & MRI Evaluation",
      "Kidney Biopsy",
      "Blood Pressure Monitoring",
    ],
    facilities: ["monitoring-area", "inpatient-room"],
  },
  {
    slug: "cardiology",
    name: "Cardiology",
    summary:
      "Comprehensive heart care including diagnosis and treatment of cardiac diseases, hypertension, and preventive cardiology.",
    tagline: "Heart care from prevention to long-term management",
    intro: [
      "At Skyline Healthcare, our Cardiology Department provides comprehensive care for the prevention, diagnosis, and treatment of heart and blood vessel disorders. Our experienced cardiologists use advanced diagnostic technology and evidence-based treatments to deliver personalized cardiac care, helping patients maintain a healthy heart and improve their quality of life.",
      "Whether you require preventive heart screening, emergency cardiac care, or long-term management of cardiovascular conditions, our team is committed to providing compassionate, patient-centered care at every stage.",
    ],
    closing:
      "At Skyline Healthcare, our Cardiology team is dedicated to delivering advanced cardiac care through early diagnosis, modern treatment options, and comprehensive preventive care, helping patients achieve better heart health and long-term well-being.",
    image: deptImage("cardiology"),
    imageAlt: "Doctor measuring a patient’s blood pressure",
    heroImage: deptImage("cardiology"),
    heroAlt: "Doctor measuring a patient’s blood pressure",
    serviceGroups: [
      {
        title: "General Cardiology Care",
        items: [
          "Comprehensive Heart Health Evaluation",
          "Chest Pain Assessment",
          "High Blood Pressure (Hypertension) Management",
          "Heart Failure Management",
          "Preventive Cardiology",
          "Cardiovascular Risk Assessment",
        ],
      },
      {
        title: "Non-Invasive Cardiac Diagnostics",
        items: [
          "Electrocardiogram (ECG)",
          "2D Echocardiography",
          "Treadmill Test (TMT)",
          "Holter Monitoring",
          "Ambulatory Blood Pressure Monitoring (ABPM)",
          "Stress Echocardiography",
        ],
      },
      {
        title: "Interventional Cardiology",
        items: [
          "Coronary Angiography",
          "Coronary Angioplasty (PTCA)",
          "Coronary Stent Placement",
          "Peripheral Angiography",
          "Peripheral Angioplasty",
          "Emergency Cardiac Interventions",
        ],
      },
      {
        title: "Cardiac Rhythm Management",
        items: [
          "Arrhythmia Evaluation",
          "Pacemaker Implantation",
          "Implantable Cardiac Device Evaluation",
          "Heart Rhythm Monitoring",
          "Management of Palpitations",
        ],
      },
      {
        title: "Preventive Heart Care",
        items: [
          "Heart Health Screening",
          "Blood Pressure Monitoring",
          "Cholesterol Management",
          "Diabetes-Related Heart Care",
          "Weight Management Counseling",
          "Nutrition & Lifestyle Guidance",
          "Smoking Cessation Support",
          "Regular Cardiac Check-ups",
        ],
      },
    ],
    conditions: [
      "Coronary Artery Disease",
      "Heart Attack (Myocardial Infarction)",
      "Heart Failure",
      "Hypertension",
      "Cardiac Arrhythmias",
      "Valvular Heart Disease",
      "Congenital Heart Disease",
      "Cardiomyopathy",
      "Peripheral Artery Disease",
      "High Cholesterol",
      "Chest Pain",
      "Syncope (Fainting)",
    ],
    diagnostics: [
      "Electrocardiogram (ECG)",
      "2D Echocardiography",
      "Treadmill Test (TMT)",
      "Holter Monitoring",
      "Ambulatory Blood Pressure Monitoring (ABPM)",
      "Cardiac CT & MRI Coordination",
      "Blood Tests for Cardiac Risk Assessment",
      "Cardiac Catheterization",
    ],
    facilities: ["monitoring-area", "inpatient-room"],
  },
  {
    slug: "anesthesiology",
    name: "Anesthesiology",
    summary: "Provides safe anesthesia services and perioperative pain management for surgical procedures.",
    tagline: "Safety, comfort and pain control — before, during and after surgery",
    intro: [
      "At Skyline Healthcare, our Anesthesiology Department provides safe, comprehensive, and patient-centered anaesthesia care for a wide range of surgical and medical procedures. Our experienced anaesthesiologists work closely with surgeons and other specialists to ensure patient comfort, pain control, and safety before, during, and after surgery.",
      "Using advanced monitoring systems and evidence-based practices, we deliver personalized anaesthesia plans tailored to each patient’s medical condition and surgical needs.",
    ],
    closing:
      "At Skyline Healthcare, our Anesthesiology team is dedicated to ensuring the highest standards of patient safety, comfort, and pain management through expert anaesthesia care, advanced monitoring, and comprehensive perioperative support.",
    image: deptImage("anesthesiology"),
    imageAlt: "Anaesthesiologist positioning an oxygen mask on a surgical patient",
    heroImage: deptImage("anesthesiology"),
    heroAlt: "Anaesthesiologist positioning an oxygen mask on a surgical patient",
    serviceGroups: [
      {
        title: "Pre-Anaesthesia Care",
        items: [
          "Pre-Anaesthetic Evaluation",
          "Medical Risk Assessment",
          "Anaesthesia Planning",
          "Medication Review",
          "Patient Counseling",
          "Fitness Assessment for Surgery",
        ],
      },
      {
        title: "Anaesthesia Services",
        items: [
          "General Anaesthesia",
          "Regional Anaesthesia",
          "Spinal Anaesthesia",
          "Epidural Anaesthesia",
          "Local Anaesthesia",
          "Sedation for Diagnostic & Minor Procedures",
        ],
      },
      {
        title: "Perioperative Care",
        items: [
          "Intraoperative Patient Monitoring",
          "Airway Management",
          "Fluid & Blood Management",
          "Cardiovascular Monitoring",
          "Critical Care Support During Surgery",
          "Emergency Anaesthesia Services",
        ],
      },
      {
        title: "Pain Management Services",
        items: [
          "Postoperative Pain Management",
          "Labour Analgesia (Painless Delivery)",
          "Acute Pain Management",
          "Chronic Pain Evaluation",
          "Nerve Block Procedures",
          "Cancer Pain Management",
        ],
      },
      {
        title: "Anaesthesia Support for Specialties",
        items: [
          "General Surgery",
          "Orthopaedic Surgery",
          "Obstetric & Gynaecological Surgery",
          "Paediatric Surgery",
          "Neurosurgery",
          "Cardiothoracic Surgery",
          "Urological Surgery",
          "ENT Surgery",
        ],
      },
      {
        title: "Critical Care Support",
        items: [
          "Intensive Care Unit (ICU) Management",
          "Ventilator Support",
          "Emergency Airway Management",
          "Hemodynamic Monitoring",
          "Resuscitation Services",
          "Postoperative Critical Care",
        ],
      },
      {
        title: "Advanced Monitoring Services",
        items: [
          "Continuous Cardiac Monitoring",
          "Blood Pressure Monitoring",
          "Oxygen Saturation Monitoring",
          "Capnography",
          "Temperature Monitoring",
          "Advanced Haemodynamic Monitoring",
        ],
      },
    ],
    facilities: ["operation-theatre", "recovery-ward", "monitoring-area"],
  },
];

export const getDepartment = (slug: string) => departments.find((d) => d.slug === slug);
export const isDepartmentSlug = (slug: string): slug is DepartmentSlug =>
  (departmentSlugs as readonly string[]).includes(slug);
