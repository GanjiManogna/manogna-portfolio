import { Binary, Braces, Cloud, Database, Layers3, Server, Terminal, AudioLines } from "lucide-react";
import { skills } from "@/data/skills";
import Reveal from "./Reveal";
import SkillBadges from "./SkillBadges";

const icons = [Braces, Layers3, Server, Binary, AudioLines, Database, Cloud, Terminal];
const order = [0, 1, 2, 5, 3, 4, 6, 7];

export default function Skills() {
  return (
    <section id="skills" className="section container" aria-labelledby="skills-title">
      <Reveal className="section-heading"><h2 id="skills-title">Technical <em>skills</em></h2></Reveal>
      <div className="skills-grid">
        {order.map((index) => {
          const { title, items, tone } = skills[index];
          const Icon = icons[index];
          return (
            <article className="skill-panel tone-panel" data-tone={tone} key={title}>
              <div className="skill-heading"><span className="tile-icon"><Icon size={19} aria-hidden="true" /></span><h3>{title}</h3></div>
              <SkillBadges items={items} />
            </article>
          );
        })}
      </div>
    </section>
  );
}
