"use client";

import { Plus } from "lucide-react";
import { useId, useState, type ReactNode } from "react";

export default function ContextCard({ title, icon, summary, children, tone, media, label, footer, overlay = false, className = "" }: {
  title: string;
  icon: ReactNode;
  summary: ReactNode;
  children: ReactNode;
  tone: string;
  media?: ReactNode;
  label?: string;
  footer?: ReactNode;
  overlay?: boolean;
  className?: string;
}) {
  const id = useId();
  const [pinned, setPinned] = useState(false);
  const [preview, setPreview] = useState(false);
  const expanded = pinned || preview;

  return (
    <article
      className={"context-card tone-panel " + className}
      data-tone={tone}
      data-expanded={expanded}
      data-overlay={overlay}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setPreview(true);
      }}
      onPointerLeave={() => setPreview(false)}
      onFocus={(event) => {
        if (event.target.matches(":focus-visible")) setPreview(true);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPreview(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setPreview(false);
          setPinned(false);
        }
      }}
    >
      {media}
      <div className="context-head">
        <span className="tile-icon">{icon}</span>
        {overlay && <h3>{title}</h3>}
        <button className="context-trigger" type="button" aria-label={"Preview " + title}
          aria-expanded={expanded} aria-controls={id}
          onClick={() => {
            setPinned(!pinned);
            setPreview(false);
          }}
        ><Plus size={18} aria-hidden="true" /></button>
      </div>
      {label && <p className="eyebrow">{label}</p>}
      {!overlay && <h3>{title}</h3>}
      <div className="context-stack">
        <div className="context-summary" aria-hidden={!overlay && expanded}>{summary}</div>
        <div id={id} className="context-extra" aria-hidden={!expanded}>{children}</div>
      </div>
      {footer}
    </article>
  );
}
