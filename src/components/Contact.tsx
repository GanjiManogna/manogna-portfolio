import { ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { profile } from "@/data/portfolio";
import CopyEmail from "./CopyEmail";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section className="closing-contact container" aria-labelledby="contact-title">
      <Reveal className="contact-panel panel">
        <Sparkles size={27} strokeWidth={1.4} aria-hidden="true" />
        <h2 id="contact-title">Let’s <em>connect.</em></h2>
        <p>I’m open to fresher opportunities in Hyderabad and remote roles.</p>
        <div className="hero-actions">
          <a className="button primary email-link" href={"mailto:" + profile.email}>
            <Mail size={17} aria-hidden="true" /> {profile.email}
          </a>
          <CopyEmail email={profile.email} />
          <a className="button secondary" href={profile.linkedin}>Connect on LinkedIn <ArrowUpRight size={17} aria-hidden="true" /></a>
          <a className="button secondary" href={profile.github}>Visit GitHub <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </Reveal>
    </section>
  );
}
