import { ArrowDown, ArrowDownRight, ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import Image from "next/image";
import portrait from "../../public/images/profile.webp";
import { education, profile } from "@/data/portfolio";
import ResumeLinks from "./ResumeLinks";
import HeroTitles from "./HeroTitles";
import SocialIcon from "./SocialIcon";
import { projects } from "@/data/projects";

export default function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="availability"><span />{profile.availability}</p>
        <h1 id="hero-title">Ganji <em>Manogna<span>.</span></em></h1>
        <HeroTitles />
        <p className="hero-intro">{profile.introduction}</p>
        <div className="hero-actions">
          <a className="button primary" href="#work">Explore my work <ArrowDownRight size={18} aria-hidden="true" /></a>
          <ResumeLinks />
        </div>
        <div className="social-links">
          <a href={profile.github}><SocialIcon brand="github" /> GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href={profile.linkedin}><SocialIcon brand="linkedin" /> LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="portrait-wrap">
        <div className="portrait">
          <Image
            src={portrait}
            alt="Ganji Manogna"
            className="portrait-image"
            sizes="(max-width: 463px) 65vw, (max-width: 720px) 275px, (max-width: 1050px) 34vw, 345px"
            loading="eager"
          />
          <Sparkles className="portrait-sparkle" size={28} strokeWidth={1.4} aria-hidden="true" />
        </div>
        <p className="portrait-caption"><MapPin size={15} aria-hidden="true" /> {profile.location}</p>
      </div>
      <dl className="hero-highlights">
        <div data-tone="lavender"><dt>B.Tech CGPA</dt><dd>{education[0].cgpa}</dd></div>
        <div data-tone="mint"><dt>Portfolio projects</dt><dd>{projects.length}</dd></div>
        <div data-tone="peach"><dt>Graduation</dt><dd>{education[0].end.date.slice(0, 4)}</dd></div>
      </dl>
      <a className="work-cue" href="#work"><ArrowDown size={14} aria-hidden="true" /> Selected work</a>
    </section>
  );
}
