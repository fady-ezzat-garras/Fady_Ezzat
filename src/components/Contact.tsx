"use client";

import { Reveal, SectionHeading } from "@/components/Reveal";
import { CV_PATH } from "@/data/portfolio";
import type { ProfileData } from "@/lib/types";

function displayUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export function Contact({ profile }: { profile: ProfileData }) {
  const links = [
    profile.email
      ? { label: "Email", href: `mailto:${profile.email}`, value: profile.email }
      : null,
    profile.phone
      ? { label: "Phone", href: profile.phoneHref, value: profile.phone }
      : null,
    profile.whatsapp
      ? {
          label: "WhatsApp",
          href: profile.whatsapp,
          value: "Message on WhatsApp",
        }
      : null,
    profile.linkedin
      ? {
          label: "LinkedIn",
          href: profile.linkedin,
          value: displayUrl(profile.linkedin),
        }
      : null,
    profile.github
      ? {
          label: "GitHub",
          href: profile.github,
          value: displayUrl(profile.github),
        }
      : null,
    profile.mostaql
      ? {
          label: "Mostaql",
          href: profile.mostaql,
          value: displayUrl(profile.mostaql),
        }
      : null,
    profile.khamsat
      ? {
          label: "Khamsat",
          href: profile.khamsat,
          value: displayUrl(profile.khamsat),
        }
      : null,
    {
      label: "CV",
      href: CV_PATH,
      value: "Download CV (PDF)",
    },
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section id="contact" className="section-pad py-20 md:py-28">
      <div className="container-max">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build something solid"
          description="Open to full-time roles and remote work. Reach out by email, WhatsApp, or the chat."
        />

        <Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {links.map((item) => (
              <a
                key={item.label}
                href={item.href}
                download={item.href.endsWith(".pdf") ? "Fady_Ezzat_Full_Stack_CV.pdf" : undefined}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                className="surface-card block p-5 hover:-translate-y-0.5"
              >
                <p className="eyebrow text-[0.7rem]">{item.label}</p>
                <p className="mt-3 break-all text-[0.98rem] font-semibold tracking-[-0.015em] text-navy-deep md:text-[1.02rem]">
                  {item.value}
                </p>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
