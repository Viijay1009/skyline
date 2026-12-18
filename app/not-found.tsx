import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { site } from "@/lib/data/site";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80svh] flex-col justify-center pb-16 pt-40">
      <p className="eyebrow mb-6">Page not found</p>
      <h1 className="display-lg max-w-[16ch]">
        We couldn&rsquo;t find <span className="accent-serif text-teal-700">that page.</span>
      </h1>
      <p className="lede mt-6 max-w-xl">The page may have moved when our website was redesigned. These links will help you find what you need.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className={buttonVariants({ variant: "primary", size: "lg" })}>
          Go to the home page <ArrowRight />
        </Link>
        <Link href="/departments" className={buttonVariants({ variant: "outline", size: "lg" })}>
          Departments
        </Link>
        <Link href="/doctors" className={buttonVariants({ variant: "outline", size: "lg" })}>
          Doctors
        </Link>
        <a href={site.phone.main.href} className={buttonVariants({ variant: "ghost", size: "lg" })}>
          <Phone /> {site.phone.main.display}
        </a>
      </div>
    </section>
  );
}
