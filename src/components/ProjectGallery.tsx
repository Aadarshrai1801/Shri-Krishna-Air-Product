"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import type { Project } from "@/data/projects";
import { categories, categoryList, type CategoryId } from "@/data/categories";
import { MediaImage } from "./MediaImage";
import { projectPhoto } from "@/data/media";

const formatDate = (d: string) =>
  new Date(`${d}-01`).toLocaleDateString("en-IN", { month: "short", year: "numeric" });

export function ProjectCard({ project, onOpen }: { project: Project; onOpen?: () => void }) {
  const hasImages = project.images.length > 0;
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-line bg-white">
      <div className="relative aspect-[16/10]">
        {hasImages && onOpen ? (
          <button type="button" onClick={onOpen} className="absolute inset-0" aria-label={`View photos: ${project.title}`}>
            <MediaImage src={project.images[0]} stock={projectPhoto[project.slug]} alt={project.title} category={project.category} />
          </button>
        ) : (
          <MediaImage src={project.images[0]} stock={projectPhoto[project.slug]} alt={project.title} category={project.category} />
        )}
        {project.sample && (
          <span className="nameplate absolute top-3 left-3 rounded bg-white/90 px-2 py-1 text-slate-700">
            Sample
          </span>
        )}
        {project.images.length > 1 && (
          <span className="nameplate absolute right-3 bottom-3 rounded bg-brand-950/75 px-2 py-1 text-white">
            {project.images.length} photos
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-slate-500">{categories[project.category].short}</p>
        <h3 className="mt-1 text-lg font-medium text-brand-900">{project.title}</h3>
        <p className="mt-2 text-sm text-slate-600">{project.description}</p>
        <p className="nameplate mt-auto flex items-center gap-1.5 pt-4 text-slate-500">
          <MapPin className="size-3.5" aria-hidden="true" />
          {project.location} · {formatDate(project.date)}
        </p>
      </div>
    </article>
  );
}

function Lightbox({ project, onClose }: { project: Project; onClose: () => void }) {
  const [i, setI] = useState(0);
  const n = project.images.length;
  const prev = useCallback(() => setI((v) => (v - 1 + n) % n), [n]);
  const next = useCallback(() => setI((v) => (v + 1) % n), [n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, prev, next]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-[60] flex flex-col bg-black/90 p-4"
      onClick={onClose}
    >
      <div className="flex items-center justify-between text-white" onClick={(e) => e.stopPropagation()}>
        <p className="text-sm font-medium">
          {project.title} <span className="text-white/60">({i + 1}/{n})</span>
        </p>
        <button type="button" onClick={onClose} aria-label="Close" className="rounded p-2 hover:bg-white/10">
          <X className="size-6" />
        </button>
      </div>
      <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
        <Image src={project.images[i]} alt={`${project.title} — photo ${i + 1}`} fill sizes="100vw" className="object-contain" />
        {n > 1 && (
          <>
            <button type="button" onClick={prev} aria-label="Previous photo" className="absolute top-1/2 left-0 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20">
              <ChevronLeft className="size-7" />
            </button>
            <button type="button" onClick={next} aria-label="Next photo" className="absolute top-1/2 right-0 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20">
              <ChevronRight className="size-7" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [open, setOpen] = useState<Project | null>(null);
  const availableCategories = categoryList.filter((c) => projects.some((p) => p.category === c.id));
  const list = category === "all" ? projects : projects.filter((p) => p.category === category);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {[{ id: "all" as const, short: "All work" }, ...availableCategories].map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={category === c.id}
            onClick={() => setCategory(c.id)}
            className={`rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${
              category === c.id ? "border-brand-800 bg-brand-800 text-white" : "border-slate-300 text-slate-700 hover:border-brand-600"
            }`}
          >
            {c.short}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <ProjectCard key={p.slug} project={p} onOpen={() => setOpen(p)} />
        ))}
      </div>
      {open && <Lightbox project={open} onClose={() => setOpen(null)} />}
    </>
  );
}
