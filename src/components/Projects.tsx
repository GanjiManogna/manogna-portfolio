"use client";

import { Aperture, ArrowUpRight, AudioLines, ChartNoAxesCombined, ChevronDown, List, Leaf, Maximize2, Mic, Plane, Sprout, Wind, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { projects, type Project, type ProjectVisual } from "@/data/projects";
import Reveal from "./Reveal";
import SocialIcon from "./SocialIcon";

const filters = ["All", "AI/ML", "Full Stack", "Data Science", "Voice AI"] as const;
type Filter = typeof filters[number];
const art = {
  deepfake: { icon: Aperture, tone: "lavender", filters: ["AI/ML"] },
  veyacare: { icon: AudioLines, tone: "rose", filters: ["AI/ML", "Full Stack", "Voice AI"] },
  aircraft: { icon: Plane, tone: "blue", filters: ["AI/ML"] },
  sustainability: { icon: Leaf, tone: "mint", filters: ["AI/ML", "Full Stack"] },
  "house-prices": { icon: ChartNoAxesCombined, tone: "peach", filters: ["AI/ML", "Data Science"] },
  "winter-arc": { icon: Sprout, tone: "mint", filters: ["Full Stack"] },
  "voice-assistant": { icon: Mic, tone: "rose", filters: ["Voice AI"] },
  "air-quality": { icon: Wind, tone: "blue", filters: ["AI/ML", "Data Science"] },
} satisfies Record<Project["id"], { icon: typeof Leaf; tone: string; filters: readonly Filter[] }>;

function ProjectCard({ project, onEnlarge }: { project: Project; onEnlarge: (visual: ProjectVisual) => void }) {
  const { icon: Icon, tone } = art[project.id];
  const title = project.displayTitle ?? project.title;
  const highlightsId = useId();
  const image = project.thumbnail ?? project.screenshot;
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [hideTooltips, setHideTooltips] = useState(false);
  const expanded = hovered || focused || pinned;

  return (
    <article className="project-card" data-tone={tone} aria-labelledby={project.id + "-title"}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setHovered(false);
          setFocused(false);
          setPinned(false);
          setHideTooltips(true);
        }
      }}>
      <div className="project-art">
        {image ? (
          <Image src={image.src} alt={image.alt} fill
            sizes={"(max-width: 560px) 100vw, (max-width: 900px) 50vw, " + (project.featured ? "370px" : "550px")} />
        ) : <div className="art-emblem" aria-hidden="true"><Icon size={52} strokeWidth={1.2} /></div>}
        <div className="project-preview-actions" data-hide-tooltips={hideTooltips}
          onPointerEnter={() => setHideTooltips(false)} onFocus={() => setHideTooltips(false)}>
          <span className="project-preview-control">
            <button type="button" className="image-zoom" aria-label={"Highlights for " + title}
              aria-describedby={highlightsId + "-tip"} aria-expanded={expanded} aria-controls={highlightsId}
              onFocus={(event) => {
                if (event.currentTarget.matches(":focus-visible")) setFocused(true);
              }}
              onBlur={() => setFocused(false)}
              onClick={() => {
                setPinned(!pinned);
                setHovered(false);
                setFocused(false);
              }}>
              <List size={14} aria-hidden="true" />
            </button>
            <span role="tooltip" id={highlightsId + "-tip"}>Show project highlights</span>
          </span>
          {project.screenshot && (
            <span className="project-preview-control">
              <button type="button" className="image-zoom" aria-label={"Enlarge screenshot for " + title}
                aria-describedby={highlightsId + "-image-tip"}
                onClick={() => {
                  if (project.screenshot) onEnlarge(project.screenshot);
                }}><Maximize2 size={14} aria-hidden="true" /></button>
              <span role="tooltip" id={highlightsId + "-image-tip"}>Open the complete image</span>
            </span>
          )}
        </div>
        <div className="project-highlights" id={highlightsId} aria-hidden={!expanded}>
          <p>Highlights</p>
          <ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>
      <div className="project-heading">
        <p className="eyebrow">{project.category}</p>
        <h4 id={project.id + "-title"}>{title}</h4>
        {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
      </div>
      <p className="project-description">{project.summary}</p>
      <ul className="tags project-tags" aria-label="Technologies">
        {project.tags?.map((tag) => <li key={tag}>{tag}</li>)}
      </ul>
      <div className="project-actions">
        <div className="project-links">
          {project.repository && <a href={project.repository}><SocialIcon brand="github" /> GitHub</a>}
          {project.demo && <a href={project.demo} className="demo-link">Live demo <ArrowUpRight size={15} aria-hidden="true" /></a>}
        </div>
        <details id={"case-study-" + project.id}>
          <summary>Case study <ChevronDown size={16} aria-hidden="true" /></summary>
          <h5>{project.title}</h5>
          <p>{project.details ?? "Implementation notes and results are pending verification."}</p>
          {project.evaluation && <p>{project.evaluation}</p>}
          {project.evidence && (
            <ul className="project-evidence" aria-label="Project evidence">
              {project.evidence.map((visual) => (
                <li key={visual.src}>
                  <button type="button" onClick={() => onEnlarge(visual)}>
                    <Maximize2 size={15} aria-hidden="true" /> {visual.caption}
                  </button>
                </li>
              ))}
            </ul>
          )}
          {!project.repository && <p>Repository link pending verification.</p>}
        </details>
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [enlarged, setEnlarged] = useState<ProjectVisual>();
  const dialog = useRef<HTMLDialogElement>(null);
  const [linkedCaseStudy, setLinkedCaseStudy] = useState<Project["id"]>();

  useEffect(() => {
    const syncCaseStudy = () => {
      const match = projects.find(({ id }) => location.hash === "#case-study-" + id);
      if (!match) return;
      setFilter("All");
      setLinkedCaseStudy(match.id);
    };

    const frame = requestAnimationFrame(syncCaseStudy);
    window.addEventListener("hashchange", syncCaseStudy);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", syncCaseStudy);
    };
  }, []);

  useEffect(() => {
    if (!linkedCaseStudy || filter !== "All") return;
    const frame = requestAnimationFrame(() => {
      const details = document.getElementById("case-study-" + linkedCaseStudy) as HTMLDetailsElement | null;
      if (details) {
        details.open = true;
        details.querySelector("summary")?.focus({ preventScroll: true });
        details.scrollIntoView({ block: "start" });
      }
      setLinkedCaseStudy(undefined);
    });
    return () => cancelAnimationFrame(frame);
  }, [filter, linkedCaseStudy]);
  const visible = projects.filter(({ id }) => filter === "All" || (art[id].filters as readonly Filter[]).includes(filter));

  return (
    <section id="work" className="section container" aria-labelledby="work-title">
      <Reveal className="section-heading work-heading">
        <div>
          <p className="eyebrow">Portfolio</p>
          <h2 id="work-title">Selected <em>work</em></h2>
        </div>
        <div className="project-filters" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>
          ))}
        </div>
      </Reveal>
      <p className="sr-only" role="status">{visible.length} projects shown</p>
      {[
        { id: "featured-projects", title: "Featured Projects", featured: true },
        { id: "more-projects", title: "More Projects", featured: false },
      ].map(({ id, title, featured }) => {
        const group = visible.filter((project) => Boolean(project.featured) === featured);
        if (!group.length) return null;

        return (
          <section className="project-group" data-featured={featured} key={id} aria-labelledby={id + "-title"}>
            <h3 id={id + "-title"}>{title}</h3>
            <div className="project-grid" data-count={group.length}>
              {group.map((project) => <ProjectCard key={project.id} project={project} onEnlarge={(item) => {
                setEnlarged(item);
                dialog.current?.showModal();
              }} />)}
            </div>
          </section>
        );
      })}
      <dialog className="screenshot-dialog" ref={dialog} aria-labelledby="screenshot-title"
        onClose={() => setEnlarged(undefined)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <figure>
          <figcaption id="screenshot-title">{enlarged?.caption ?? "Project visual"}</figcaption>
          <form method="dialog"><button type="submit" className="icon-button" aria-label="Close screenshot"><X size={20} aria-hidden="true" /></button></form>
          {enlarged && (
            <>
              <div className="dialog-media"><Image src={enlarged.src} alt={enlarged.alt} fill sizes="(max-width: 950px) 90vw, 900px" /></div>
              <a className="project-full-image" href={enlarged.src} target="_blank" rel="noopener noreferrer">
                Open full-size image <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
              </a>
            </>
          )}
        </figure>
      </dialog>
    </section>
  );
}
