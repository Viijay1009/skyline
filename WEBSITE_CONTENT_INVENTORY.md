# Website Content Inventory

Source: https://skylinehealthcare.in, crawled 15 December 2026 (home, about-us, services, all 8 `/services/<slug>/` pages, doctors, doctor profiles, contact-us, blogs, 3 posts, WordPress sitemaps). All copy on the new site comes from these pages. Where it was rephrased or structured, the meaning is unchanged. **Nothing below was invented.**

## Hospital facts (verified)

| Fact | Value | Source |
| --- | --- | --- |
| Name / tagline | Skyline Healthcare — "Infinite Care"; motto "Trust Us with Your Health" | logo, footer |
| Type | 50-bedded maternity and children’s hospital | home "Who we are" |
| NICU | 15-bedded Level 3 Neonatal ICU | home |
| 24/7 | Inpatient services and emergency care for pregnant women, sick newborns, children and GI emergencies | home |
| Specialities | 8 (listed below) | /services |
| Address | Second Floor, Plot No. 2, Paper Mills Road, below Mega Mart, Velavan Nagar, Kolathur, Chennai, India 600099 | contact, footer |
| Phone | 9080520121 (customer support) | home, contact |
| Tele-consultation | +91 87540 83522 | every department page |
| Email | Skylinehealthcarekolathur@gmail.com | contact |
| Hours | Open 24 hours | contact |
| Map | https://maps.app.goo.gl/UKbtG7p3dXHSTXC49 | home |
| Social | instagram.com/skyline.healthcare, youtube.com/@SkylineHealthcare | footer |

## Doctors (9)

| Slug | Name | Designation | Department | Qualifications on original site |
| --- | --- | --- | --- | --- |
| dr-asvatha-v-c | Dr. Asvatha V C | Consultant Neonatologist & Paediatrician ("Trained in the United Kingdom") | Paediatrics & Neonatology | MD (Paediatrics), MRCPCH (UK), RCPCH Fellowship in Neonatology |
| dr-niveditha-amilthan | Dr. Niveditha Amilthan | Consultant Gynecologist & Fertility Specialist | Obstetrics & Gynaecology | **Not published** |
| dr-amilthan-k | Dr. Amilthan K | Consultant General, Laparoscopic & Gastro Surgeon | General & GI Surgery | **Not published** |
| dr-vijay-balaji-m | Dr. Vijay Balaji M | Consultant Gastroenterology, Hepatology & Therapeutic Endoscopy | Gastroenterology | **Not published** |
| dr-manoj | Dr. Manoj | Consultant Orthopaedic Surgeon | Orthopaedics & Trauma | **Not published** |
| dr-senthil-mohan, dr-siddharth, dr-abnish, dr-saikarthik | — | Consultant Anesthesiologist | Anesthesiology | **Not published** |

Biographies and clinical interests are taken verbatim from `/doctors/`. The four anaesthesiologists share identical template text on the original site; we kept it and flagged it below.

## Departments (8)

Obstetrics & Gynaecology · Paediatrics & Neonatology · Gastroenterology · General & GI Surgery · Orthopaedics & Trauma · Nephrology · Cardiology · Anesthesiology. Each has an intro, a closing statement, full service groups, conditions and diagnostics, reproduced from its `/services/<slug>/` page in `lib/data/departments.ts`.

## Other content migrated

- Values (Compassion, Integrity, Excellence), "Why choose us" paragraphs and the 7 reasons
- 3 testimonials (Priya R., Arun Kumar S., Meena Lakshmi)
- 3 blog posts (26 June 2026): health check-ups, diabetes, heart health
- Homepage copy: "Your Path to Better Health", "Comprehensive Healthcare, Delivered with Compassion", the mission line and the appointments paragraph

## Content deliberately NOT migrated

| Item | Reason |
| --- | --- |
| `/about-us/` page body | WordPress theme placeholder: "Dr. James Bradley — Cardiologist", Latin lorem ipsum, "Medora Clinic Team", "Healthgrades National Best Clinic" and stock doctor photos. None of it is Skyline content. The new About page is built from the verified facts above. |
| "Hello world!" post | WordPress default post |
| Original appointment form options (Dermatology, Dentistry, Radiology…) | Theme defaults that do not match Skyline's departments |
| `/pricing/`, `/coming-soon/` | Template pages with no Skyline content (both redirected) |

## Corrections made to obvious source errors

- Dr. Amilthan's designation was garbled ("General & GI SConsultant General, Laproscopic and Gastro Surgeryurgery"). It is normalised from his bio to "Consultant General, Laparoscopic & Gastro Surgeon".
- The Nephrology and Cardiology pages listed all nine doctors, with Dr. Manoj labelled "Anesthesiology". No doctor is actually assigned to either department, so those pages now say "Specialist consultation by appointment" instead of showing unrelated doctors.

## Information the hospital needs to supply (open items)

1. Qualifications and registration numbers for the 8 doctors without them, plus individual bios for the four anaesthesiologists.
2. The consultant names for Nephrology and Cardiology, if visiting consultants exist.
3. Confirmation that Dr. Asvatha's bio line "Currently serving as a NICU Consultant at Dr. Mehta's Hospital, Chetpet" should remain on Skyline's site.
4. Consent records for people identifiable in the facility video (staff, visitors, the newborn and the family in the OPD). See VIDEO_ASSET_REPORT.md.
5. Written consent to publish the three testimonials, and whether surnames or initials may be shown.
6. Accreditation details (for example NABH), if any. None were claimed on the original site, so none are claimed here.
7. Legal review of the new Privacy Policy and Terms (the original site had neither; both returned 404).
