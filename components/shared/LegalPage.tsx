import type { ReactNode } from "react";
import { PageHero } from "./PageHero";

export function LegalPage({
  title,
  path,
  updated,
  intro,
  children,
}: {
  title: string;
  path: string;
  updated: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow={`Last updated ${updated}`} title={title} lede={intro} crumbs={[{ name: title, href: path }]} />
      <div className="container-x">
        <div className="mx-auto max-w-3xl space-y-10 text-[1.05rem] leading-[1.8] text-slate [&_a]:font-semibold [&_a]:text-teal-700 [&_a]:underline [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-navy-800 [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:mt-3 [&_ul]:space-y-2">
          {children}
        </div>
      </div>
    </>
  );
}
