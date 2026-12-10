import type { Metadata } from "next";
import { media } from "@/data/media";
import { projects } from "@/data/projects";
import { PageHero } from "@/components/SectionHeading";
import { ProjectGallery } from "@/components/ProjectGallery";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Gas pipeline, air compressor and pneumatic installations completed by Shri Krishna Air Products.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const sorted = [...projects].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero image={media.bannerWork}
        eyebrow="Work catalogue"
        title="Our work"
        text="A look at installations and supplies we've completed for workshops, factories and clinics"
      />
      <section className="container-x py-10 sm:py-14">
        <ProjectGallery projects={sorted} />
      </section>
      <CtaBanner title="Planning a similar project?" />
    </>
  );
}
