import { pageMetadata } from "@/lib/seo";
import { doctors } from "@/lib/data/doctors";
import { PageHero } from "@/components/shared/PageHero";
import { DoctorDirectory } from "@/components/shared/DoctorDirectory";
import { AppointmentBand } from "@/components/shared/AppointmentBand";

export const metadata = pageMetadata({
  title: "Our Doctors",
  description:
    "Meet the specialists at Skyline Healthcare, Kolathur — neonatology, paediatrics, obstetrics & gynaecology, surgery, gastroenterology, orthopaedics and anaesthesiology.",
  path: "/doctors",
});

export default function DoctorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Find a doctor"
        title={
          <>
            Meet our <span className="accent-serif text-teal-700">specialists.</span>
          </>
        }
        lede={`Meet the experienced and compassionate specialists at Skyline dedicated to your health — ${doctors.length} consultants across our departments.`}
        crumbs={[{ name: "Doctors", href: "/doctors" }]}
      />
      <section className="container-x" aria-label="Doctor directory">
        <DoctorDirectory />
      </section>
      <AppointmentBand />
    </>
  );
}
