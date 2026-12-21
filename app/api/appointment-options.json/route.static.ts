import { departments } from "@/lib/data/departments";
import { doctors } from "@/lib/data/doctors";
import { site } from "@/lib/data/site";
import { NO_PREFERENCE, NOT_SURE, timeSlots, visitReasons } from "@/lib/validations/appointment";

// Static build only (*.static.ts): written out as api/appointment-options.json.
export const dynamic = "force-static";

/**
 * The appointment form's allowed values as a static JSON file, generated from the same data as the
 * site. The PHP handler on static hosting (hosting/hostinger/api/appointment.php) validates against it,
 * so the two never drift apart. Public information only.
 */
export function GET() {
  return Response.json({
    notSure: NOT_SURE,
    noPreference: NO_PREFERENCE,
    departments: Object.fromEntries(departments.map((d) => [d.slug, d.name])),
    doctors: Object.fromEntries(doctors.map((d) => [d.slug, { name: d.name, department: d.department }])),
    reasons: visitReasons,
    timeSlots,
    hospital: { name: site.name, phone: site.phone.main.display, address: site.address.full, email: site.email },
  });
}
