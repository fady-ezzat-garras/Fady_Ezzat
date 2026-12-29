"use client";

import { Reveal } from "@/components/Reveal";
import type { ProfileData } from "@/lib/types";

export function Education({ profile }: { profile: ProfileData }) {
  return (
    <section id="education" className="section-pad py-16 md:py-20">
      <div className="container-max">
        <Reveal className="mb-10 max-w-2xl md:mb-14">
          <h2 className="font-display text-[clamp(1.85rem,4vw,2.65rem)] font-bold leading-[1.08] text-navy-deep">
            Education
          </h2>
        </Reveal>

        <div className="grid gap-8 border-t border-[var(--line)] pt-10 md:grid-cols-2 xl:grid-cols-3">
          {profile.education.map((item, i) => (
            <Reveal key={item.school} delay={i * 0.08}>
              <h3 className="font-display text-[1.15rem] font-bold leading-snug text-navy-deep md:text-[1.25rem]">
                {item.school}
              </h3>
              <p className="mt-2 text-[0.98rem] leading-[1.7] text-ink-muted">
                {item.detail}
              </p>
              <p className="mt-1 text-sm font-medium text-ink-muted/80">
                {item.period}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-8 border-t border-[var(--line)] pt-10 md:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-[0.7rem] text-gold">Languages</p>
            <p className="mt-3 text-[0.98rem] leading-[1.7] text-ink-muted">
              {profile.languages}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="eyebrow text-[0.7rem] text-gold">Military Service</p>
            <p className="mt-3 text-[0.98rem] leading-[1.7] text-ink-muted">
              {profile.militaryService}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
