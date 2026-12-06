"use client";

import { Code2, Pause, Play } from "lucide-react";
import { useState } from "react";

const titles = ["Software Development", "Full Stack Development", "AI / Machine Learning", "Data Science"];

export default function HeroTitles() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="hero-role title-rotation" data-paused={paused}>
      <Code2 size={19} aria-hidden="true" />
      <span className="sr-only">{titles.join(", ")}</span>
      <span className="title-track" aria-hidden="true">
        {titles.map((title, index) => <span className={"title-slide title-" + index} key={title}>{title}</span>)}
      </span>
      <button type="button" className="title-control" aria-label={paused ? "Resume rotating titles" : "Pause rotating titles"}
        onClick={() => setPaused(!paused)}>
        {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
      </button>
    </div>
  );
}
