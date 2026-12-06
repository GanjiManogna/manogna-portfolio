"use client";

import { ArrowUpRight } from "lucide-react";
import { useId, useState } from "react";
import { projects } from "@/data/projects";
import { skillEvidenceLabels, type Skill } from "@/data/skills";

export default function SkillBadges({ items }: { items: readonly Skill[] }) {
  const [hovered, setHovered] = useState<Skill>();
  const [focused, setFocused] = useState<Skill>();
  const [selected, setSelected] = useState<Skill>();
  const id = useId();
  const active = hovered ?? focused ?? selected;

  return (
    <div className="skill-badges" onPointerLeave={() => setHovered(undefined)} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setFocused(undefined);
    }} onKeyDown={(event) => {
      if (event.key === "Escape") {
        if (event.target instanceof HTMLAnchorElement && active) {
          document.getElementById(id + "-" + items.indexOf(active))?.focus({ preventScroll: true });
        }
        setHovered(undefined);
        setFocused(undefined);
        setSelected(undefined);
      }
    }}>
      <ul className="tags tech-tags">
        {items.map((skill, index) => {
          const [name, description, evidence, logo] = skill;
          const skillId = id + "-" + index;
          const projectIds = typeof evidence === "string" ? [evidence] : evidence;
          const relatedProjects = projects.filter(({ id }) => projectIds.some((projectId) => projectId === id));
          const label = typeof evidence === "string" && evidence in skillEvidenceLabels
            ? skillEvidenceLabels[evidence as keyof typeof skillEvidenceLabels]
            : undefined;
          return (
            <li key={name}>
              <button id={skillId} type="button"
                aria-expanded={active === skill} aria-controls={skillId + "-preview"} aria-describedby={skillId + "-description"}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible")) {
                    setHovered(undefined);
                    setFocused(skill);
                  }
                }}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setHovered(skill);
                }}
                onClick={() => {
                  setSelected(selected === skill ? undefined : skill);
                  setHovered(undefined);
                  setFocused(undefined);
                }}>
                {logo && <span className="tech-logo" style={{ maskImage: `url(/tech-icons/${logo}.svg)` }} aria-hidden="true" />}
                {name}
              </button>
              <span className="sr-only" id={skillId + "-description"}>{description}{label && " " + label + "."}</span>
              <div className="skill-context" id={skillId + "-preview"} hidden={active !== skill}
                onFocus={() => setFocused(skill)}>
                <p><strong>{name}</strong> · {description}</p>
                {relatedProjects.map((project) => (
                  <div key={project.id}>
                    <a href={"#case-study-" + project.id} onClick={(event) => {
                      if (window.location.hash === event.currentTarget.hash) window.dispatchEvent(new HashChangeEvent("hashchange"));
                    }}>{project.title} <ArrowUpRight size={13} aria-hidden="true" /></a>
                  </div>
                ))}
                {evidence === "forage" ? (
                  <a href="#certifications">{label} <ArrowUpRight size={13} aria-hidden="true" /></a>
                ) : label && <span>{label}</span>}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
