"use client";

import { SectionHeading } from "@/components/Reveal";
import type { ProfileData } from "@/lib/types";

export function About({ profile }: { profile: ProfileData }) {
  return (
    <section id="about" className="section-pad py-20 md:py-28">
      <div className="container-max">
        <SectionHeading
          eyebrow="About"
          title="Production-minded full stack work"
          description={profile.summary}
        />
      </div>
    </section>
  );
}
