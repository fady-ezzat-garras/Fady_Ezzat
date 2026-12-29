import type { Metadata } from "next";
import { About } from "@/components/About";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { SectionTimeTracker } from "@/components/SectionTimeTracker";
import { VisitTracker } from "@/components/VisitTracker";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { getPortfolioData } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPortfolioData();
  const name = data.profile.fullName || data.profile.name || "Portfolio";
  const title = data.profile.title
    ? `${name} | ${data.profile.title}`
    : name;
  const description =
    data.profile.shortPitch ||
    data.profile.summary ||
    `${name} portfolio`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: "https://fady-ezzat.vercel.app",
      type: "website",
      images: [{ url: "/profile.jpeg", alt: name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/profile.jpeg"],
    },
  };
}

export default async function Home() {
  const data = await getPortfolioData();

  return (
    <>
      <VisitTracker />
      <SectionTimeTracker />
      <AnimatedBackground />
      <Header profile={data.profile} />
      <main>
        <Hero profile={data.profile} />
        <About profile={data.profile} />
        <Experience items={data.experience} />
        <Projects items={data.projects} />
        <Skills groups={data.skillGroups} />
        <Education profile={data.profile} />
        <Contact profile={data.profile} />
      </main>
      <Footer profile={data.profile} />
      <ChatWidget hostName={data.profile.name || "Fady"} />
    </>
  );
}
