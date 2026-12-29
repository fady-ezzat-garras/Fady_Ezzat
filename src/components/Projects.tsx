"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";
import { Reveal, SectionHeading } from "@/components/Reveal";
import type {
  ProjectFeatureGroup,
  ProjectItem,
  ProjectLink,
  ProjectScreenshot,
} from "@/lib/types";

function projectLinks(project: ProjectItem): ProjectLink[] {
  if (project.links?.length) return project.links;
  if (project.href) {
    return [
      {
        label: project.href.includes("github.com") ? "View on GitHub" : "Visit live site",
        href: project.href,
      },
    ];
  }
  return [];
}

export function Projects({ items }: { items: ProjectItem[] }) {
  return (
    <section id="projects" className="section-pad py-20 md:py-28">
      <div className="container-max">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work worth opening"
          description="Live SaaS products, e-commerce themes, and AI-assisted platforms shipped for real merchants and learners."
        />

        <div className="grid min-w-0 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.map((project, index) => {
            const featured = Boolean(project.screenshots?.length);
            return (
              <Reveal
                key={project.title}
                delay={Math.min(index * 0.06, 0.24)}
                className={`min-w-0 ${featured ? "md:col-span-2 xl:col-span-3" : ""}`}
              >
                <article className="surface-card group block h-full min-w-0 p-4 hover:-translate-y-1 sm:p-6">
                  <ProjectBody project={project} />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectBody({ project }: { project: ProjectItem }) {
  const links = projectLinks(project);

  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 className="min-w-0 font-display text-[1.2rem] font-bold leading-snug text-navy-deep transition group-hover:text-accent-strong sm:text-[1.25rem] md:text-[1.35rem]">
          {project.title}
        </h3>
        <span className="shrink-0 text-xs font-medium text-ink-muted">
          {project.period}
        </span>
      </div>
      <p className="mt-3 text-[0.98rem] leading-[1.7] text-ink-muted">
        {project.description}
      </p>
      {project.highlights?.length ? (
        <ProjectHighlights items={project.highlights} />
      ) : null}
      {project.features?.length ? (
        <ProjectFeatures groups={project.features} />
      ) : null}
      {project.stack.length > 0 ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg bg-bg-soft px-2.5 py-1 text-xs font-semibold tracking-[-0.01em] text-navy"
            >
              {tech}
            </span>
          ))}
        </div>
      ) : null}
      {project.screenshots?.length ? (
        <ProjectGallery screenshots={project.screenshots} />
      ) : null}
      {links.length > 0 ? (
        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
          {links.map((link) => (
            <a
              key={`${link.label}-${link.href}`}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-accent transition hover:text-accent-strong"
            >
              {link.label} →
            </a>
          ))}
        </div>
      ) : null}
    </>
  );
}

function ProjectHighlights({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="relative break-words pl-4 text-[0.98rem] leading-[1.7] text-ink-muted before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-sky"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function ProjectFeatures({ groups }: { groups: ProjectFeatureGroup[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="mt-4 min-w-0">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="text-sm font-semibold text-accent transition hover:text-accent-strong"
      >
        {open ? "Hide features" : "See all features"}
      </button>
      {open ? (
        <div
          id={panelId}
          className="mt-4 grid min-w-0 gap-3 sm:grid-cols-2 sm:gap-4"
        >
          {groups.map((group) => (
            <div
              key={group.title}
              className="min-w-0 rounded-xl border border-line bg-bg-soft/70 p-3 sm:p-4"
            >
              <p className="text-sm font-semibold text-navy-deep">{group.title}</p>
              <ul className="mt-2 space-y-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="relative break-words pl-4 text-sm leading-6 text-ink-muted before:absolute before:left-0 before:top-[0.65em] before:h-1 before:w-1 before:rounded-full before:bg-sky"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function ProjectGallery({ screenshots }: { screenshots: ProjectScreenshot[] }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const current = screenshots[active] ?? screenshots[0];

  useEffect(() => {
    if (!open) return;

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowRight") {
        setActive((index) => (index + 1) % screenshots.length);
      }
      if (event.key === "ArrowLeft") {
        setActive((index) => (index - 1 + screenshots.length) % screenshots.length);
      }
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, screenshots.length]);

  if (!current) return null;

  return (
    <div className="mt-5 min-w-0 max-w-full">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="block w-full max-w-full overflow-hidden rounded-xl border border-line bg-bg-soft text-left"
        aria-label={`Open screenshot: ${current.caption}`}
      >
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          width={1856}
          height={932}
          unoptimized
          className="h-auto w-full max-w-full"
          sizes="(max-width: 1120px) 100vw, 1120px"
        />
      </button>
      <p className="mt-2 text-sm font-medium text-ink-muted">{current.caption}</p>
      <div className="mt-3 flex max-w-full gap-2 overflow-x-auto pb-1">
        {screenshots.map((shot, index) => (
          <button
            key={shot.src}
            type="button"
            onClick={() => setActive(index)}
            aria-label={shot.caption}
            aria-pressed={index === active}
            className={`relative h-14 w-28 shrink-0 overflow-hidden rounded-lg border ${
              index === active ? "border-accent" : "border-line"
            }`}
          >
            <Image
              src={shot.src}
              alt=""
              fill
              unoptimized
              sizes="112px"
              className="object-cover object-top"
            />
          </button>
        ))}
      </div>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={1856}
              height={932}
              unoptimized
              className="h-auto w-full max-w-full rounded-xl"
              sizes="100vw"
            />
            <div className="mt-3 flex items-center justify-between gap-3 text-sm text-white">
              <p>{current.caption}</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="rounded-lg bg-white/15 px-3 py-1.5"
                  onClick={() =>
                    setActive((index) => (index - 1 + screenshots.length) % screenshots.length)
                  }
                >
                  Previous
                </button>
                <button
                  type="button"
                  className="rounded-lg bg-white/15 px-3 py-1.5"
                  onClick={() => setActive((index) => (index + 1) % screenshots.length)}
                >
                  Next
                </button>
                <button
                  type="button"
                  className="rounded-lg bg-white/15 px-3 py-1.5"
                  onClick={() => setOpen(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
