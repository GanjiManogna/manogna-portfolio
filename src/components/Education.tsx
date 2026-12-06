import { FileText, GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";
import ResumeLinks from "./ResumeLinks";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="section container" aria-labelledby="education-title">
      <Reveal className="section-heading">
        <h2 id="education-title">My <em>Education</em></h2>
      </Reveal>
      <ol className="education-timeline">
        {education.map(({ degree, college, location, start, end, cgpa }, index) => (
          <li key={degree}>
            <Reveal>
              <article className="degree-panel tone-panel" data-tone={index === 0 ? "lavender" : "mint"}>
                <span className="timeline-marker" aria-hidden="true"><GraduationCap size={21} /></span>
                <p className="eyebrow"><time dateTime={start.date}>{start.label}</time> – <time dateTime={end.date}>{end.label}</time></p>
                <h3>{degree}</h3>
                <p>{college}, {location}</p>
                <p className="grade"><strong>{cgpa}</strong> CGPA</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
      <Reveal>
        <section id="resume" className="resume-strip tone-panel" data-tone="peach" aria-labelledby="resume-title">
          <h3 id="resume-title"><FileText size={23} aria-hidden="true" /> Resume</h3>
          <div className="hero-actions resume-actions"><ResumeLinks /></div>
        </section>
      </Reveal>
    </section>
  );
}
