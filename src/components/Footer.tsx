import type { ProfileData } from "@/lib/types";

export function Footer({ profile }: { profile: ProfileData }) {
  const roleLine = [profile.title, profile.location].filter(Boolean).join(" · ");

  return (
    <footer className="section-pad border-t border-[var(--line)] py-8">
      <div className="container-max flex flex-col gap-3 text-sm font-medium tracking-[-0.01em] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.fullName || profile.name}
        </p>
        <p>{roleLine || profile.title}</p>
      </div>
    </footer>
  );
}
