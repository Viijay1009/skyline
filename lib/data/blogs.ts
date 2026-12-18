// Articles published on skylinehealthcare.in (all dated 26 June 2026).
// The WordPress placeholder post "Hello world!" is intentionally not migrated.

export type BlogBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: readonly string[] };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readingMinutes: number;
  image: string;
  imageAlt: string;
  relatedDepartment?: string;
  body: readonly BlogBlock[];
};

export const blogPosts: readonly BlogPost[] = [
  {
    slug: "why-regular-health-check-ups-are-important",
    title: "Why Regular Health Check-ups Are Important",
    excerpt:
      "Many health conditions develop without noticeable symptoms. Routine health check-ups help detect problems early, allowing timely treatment and better health outcomes.",
    category: "Preventive Care",
    publishedAt: "2026-06-26",
    readingMinutes: 3,
    image: "/images/hero-frames/monitoring-area.webp",
    imageAlt: "Monitoring and diagnostic equipment at Skyline Healthcare",
    body: [
      { type: "h2", text: "Introduction" },
      {
        type: "p",
        text: "Many health conditions develop without noticeable symptoms. Routine health check-ups help detect problems early, allowing timely treatment and better health outcomes.",
      },
      { type: "h2", text: "Benefits of Preventive Health Check-ups" },
      { type: "h3", text: "Early Detection" },
      { type: "p", text: "Screening tests can identify diseases before symptoms appear, improving treatment success." },
      { type: "h3", text: "Better Disease Management" },
      {
        type: "p",
        text: "People with chronic conditions like hypertension or diabetes benefit from regular monitoring and adjustments to treatment plans.",
      },
      { type: "h3", text: "Personalized Health Advice" },
      {
        type: "p",
        text: "Doctors can recommend lifestyle changes based on your age, family history, and current health status.",
      },
      { type: "h3", text: "Cost Savings" },
      { type: "p", text: "Preventing illness or identifying diseases early often reduces long-term medical expenses." },
      { type: "h2", text: "Who Should Get Regular Check-ups?" },
      {
        type: "ul",
        items: [
          "Adults above 30 years",
          "People with a family history of chronic diseases",
          "Individuals with diabetes, hypertension, or obesity",
          "Anyone experiencing ongoing health concerns",
        ],
      },
      { type: "h2", text: "Conclusion" },
      {
        type: "p",
        text: "Preventive healthcare is one of the best investments you can make for your future. Scheduling regular health check-ups helps maintain overall wellness and supports a healthier life.",
      },
    ],
  },
  {
    slug: "understanding-diabetes-symptoms-prevention-and-management",
    title: "Understanding Diabetes: Symptoms, Prevention, and Management",
    excerpt:
      "Diabetes is a common condition that affects how the body uses blood sugar. Early diagnosis and proper management can help prevent complications and improve quality of life.",
    category: "Chronic Conditions",
    publishedAt: "2026-06-26",
    readingMinutes: 3,
    image: "/images/departments/nephrology.webp",
    imageAlt: "Clinician discussing kidney health, one of the organs affected by long-term diabetes",
    body: [
      { type: "h2", text: "Introduction" },
      {
        type: "p",
        text: "Diabetes is a common condition that affects how the body uses blood sugar. Early diagnosis and proper management can help prevent complications and improve quality of life.",
      },
      { type: "h2", text: "Common Symptoms" },
      {
        type: "ul",
        items: [
          "Frequent urination",
          "Increased thirst",
          "Unexplained weight loss",
          "Constant fatigue",
          "Blurred vision",
          "Slow wound healing",
        ],
      },
      { type: "h2", text: "Prevention Tips" },
      {
        type: "ul",
        items: [
          "Maintain a healthy body weight.",
          "Exercise regularly.",
          "Eat a balanced diet rich in fiber.",
          "Reduce sugary beverages and processed foods.",
          "Get regular health screenings.",
        ],
      },
      { type: "h2", text: "Managing Diabetes" },
      {
        type: "p",
        text: "Successful diabetes management includes medication (if prescribed), healthy eating, physical activity, and regular blood sugar monitoring. Following your doctor’s recommendations is essential.",
      },
      { type: "h2", text: "Conclusion" },
      {
        type: "p",
        text: "Living with diabetes is manageable when diagnosed early and treated appropriately. Regular medical check-ups play a key role in preventing complications.",
      },
    ],
  },
  {
    slug: "5-simple-tips-to-keep-your-heart-healthy",
    title: "5 Simple Tips to Keep Your Heart Healthy",
    excerpt:
      "A healthy heart is essential for a long and active life. Small lifestyle changes can significantly reduce the risk of heart disease.",
    category: "Heart",
    publishedAt: "2026-06-26",
    readingMinutes: 3,
    image: "/images/departments/cardiology.webp",
    imageAlt: "Doctor checking a patient’s blood pressure during a heart health consultation",
    relatedDepartment: "cardiology",
    body: [
      { type: "h2", text: "Introduction" },
      {
        type: "p",
        text: "A healthy heart is essential for a long and active life. Small lifestyle changes can significantly reduce the risk of heart disease. By following healthy habits every day, you can improve your overall well-being and maintain good cardiovascular health.",
      },
      { type: "h2", text: "1. Eat a Balanced Diet" },
      {
        type: "p",
        text: "Choose fruits, vegetables, whole grains, lean proteins, and healthy fats. Limit processed foods, excess salt, and sugary drinks to help maintain healthy blood pressure and cholesterol levels.",
      },
      { type: "h2", text: "2. Stay Physically Active" },
      {
        type: "p",
        text: "Aim for at least 30 minutes of moderate exercise on most days of the week. Walking, cycling, swimming, or yoga can improve heart health and overall fitness.",
      },
      { type: "h2", text: "3. Manage Stress" },
      {
        type: "p",
        text: "Chronic stress may affect your heart. Practice meditation, deep breathing, or spend time doing activities you enjoy to reduce stress.",
      },
      { type: "h2", text: "4. Get Regular Health Check-ups" },
      {
        type: "p",
        text: "Routine health screenings help detect conditions such as high blood pressure, diabetes, and high cholesterol before they become serious.",
      },
      { type: "h2", text: "5. Avoid Smoking and Excess Alcohol" },
      {
        type: "p",
        text: "Smoking damages blood vessels and increases the risk of heart disease. Limiting alcohol consumption also supports better heart health.",
      },
      { type: "h2", text: "Conclusion" },
      {
        type: "p",
        text: "Simple daily habits can make a significant difference in protecting your heart. Consult your healthcare provider for personalized advice and regular preventive check-ups.",
      },
    ],
  },
];

export const getBlogPost = (slug: string) => blogPosts.find((p) => p.slug === slug);
