import { testimonials } from "@/lib/data/site";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StaggerAnimation } from "@/components/motion/StaggerAnimation";
import { cn } from "@/lib/utils";

/** The sentence from each testimonial set large as its headline: always verbatim from the quote. */
const HIGHLIGHTS: Record<string, string> = {
  "Priya R.": "I felt genuinely looked after.",
  "Arun Kumar S.": "The doctors took time to answer all my questions",
  "Meena Lakshmi": "the medical staff are always friendly and attentive",
};

/** Quote text with its highlight marked, so the large line visibly comes from the patient's own words. */
function QuoteBody({ quote, highlight }: { quote: string; highlight?: string }) {
  const at = highlight ? quote.indexOf(highlight) : -1;
  if (!highlight || at < 0) return <>{quote}</>;
  return (
    <>
      {quote.slice(0, at)}
      <mark className="bg-transparent font-semibold text-navy-800 underline decoration-champagne decoration-2 underline-offset-4">{highlight}</mark>
      {quote.slice(at + highlight.length)}
    </>
  );
}

/**
 * Patient words, all three at once: each note leads with its most telling sentence, then the
 * full testimonial with that sentence marked. Phones swipe through them; desktop staggers them.
 */
export function Testimonials() {
  return (
    <section className="overflow-hidden bg-mist py-24 md:py-32" aria-labelledby="testimonials-heading">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading id="testimonials-heading" eyebrow="Testimonials" title="Hear what our *patients* are saying." size="md" />
          </div>
          <p className="text-slate lg:col-span-5 lg:pb-2">
            In their own words: families and patients on their care at Skyline Healthcare.
          </p>
        </div>
      </div>

      <StaggerAnimation
        as="ul"
        aria-label="Patient testimonials"
        className="mt-12 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-6 [scrollbar-width:none] sm:scroll-px-6 sm:px-6 md:mt-16 lg:mx-auto lg:grid lg:max-w-[90rem] lg:px-10 lg:grid-cols-3 lg:gap-6 lg:items-start lg:overflow-visible lg:pb-0"
      >
        {testimonials.map((t, i) => {
          const highlight = HIGHLIGHTS[t.author];
          return (
            <li
              key={t.author}
              className={cn(
                "relative flex w-[86%] shrink-0 snap-start flex-col rounded-[1.75rem] bg-white p-6 shadow-[0_30px_60px_-40px_rgba(16,47,67,0.45)] sm:w-[26rem] sm:p-8 lg:w-auto",
                i === 0 && "rounded-tl-[4rem]",
                i === 1 && "lg:mt-14",
                i === 2 && "rounded-br-[4rem]",
              )}
            >
              <figure className="flex h-full flex-col">
                <span aria-hidden className="font-display text-7xl leading-[0.6] text-champagne">
                  &ldquo;
                </span>
                {highlight && (
                  <p aria-hidden className="mt-4 font-display text-xl font-semibold leading-snug tracking-tight text-navy-800 sm:text-2xl">
                    {highlight.charAt(0).toUpperCase() + highlight.slice(1).replace(/\.$/, "")}.
                  </p>
                )}
                <blockquote className="mb-6 mt-4 text-[0.98rem] leading-relaxed text-slate">
                  <p>
                    <QuoteBody quote={t.quote} highlight={highlight} />
                  </p>
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3 border-t border-line pt-5">
                  <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-teal-700 font-display font-semibold text-white">
                    {t.author.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-semibold text-navy-800">{t.author}</span>
                    <span className="block text-sm text-slate">Skyline Healthcare patient</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          );
        })}
      </StaggerAnimation>
      <p className="container-x text-sm text-slate lg:hidden" aria-hidden>
        Swipe to read more.
      </p>
    </section>
  );
}
