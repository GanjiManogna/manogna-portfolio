import { Activity, AudioLines, Braces, ChartNoAxesCombined, FolderOpen, GraduationCap, Layers3, MapPin } from "lucide-react";
import { credentials } from "@/data/credentials";
import { education, profile, school } from "@/data/portfolio";
import { projects } from "@/data/projects";
import ContextCard from "./ContextCard";
import Reveal from "./Reveal";

const focus = [
  { title: "Software Engineering", description: "Problem-solving, clean code and application development.", Icon: Braces },
  { title: "Full Stack Development", description: "Responsive interfaces, backend APIs and databases.", Icon: Layers3 },
  { title: "Artificial Intelligence & Machine Learning", description: "Computer vision, predictive modelling and intelligent systems.", Icon: Activity },
  { title: "Generative AI & Voice AI", description: "Conversational assistants and LLM-powered applications.", Icon: AudioLines },
  { title: "Data Science", description: "Data analysis, visualization and predictive insights.", Icon: ChartNoAxesCombined },
];

const interests = [
  "Computer Vision", "Conversational AI", "Full Stack Applications",
  "Intelligent Automation", "Predictive Analytics", "Geospatial AI",
];

export default function About() {
  const stats = [
    { label: "B.Tech CGPA", value: education[0].cgpa },
    { label: "Diploma CGPA", value: education[1].cgpa },
    { label: "SSC CGPA", value: school.cgpa },
    { label: "Graduation year", value: education[0].end.date.slice(0, 4) },
  ];

  return (
    <section id="about" className="section container" aria-labelledby="about-title">
      <Reveal className="section-heading">
        <h2 id="about-title">About <em>me.</em></h2>
      </Reveal>
      <Reveal className="about-bento">
        <div className="about-main tone-panel" data-tone="rose">
          <h3>Hi, I’m <em>Manogna.</em></h3>
          <p>{profile.about}</p>
        </div>
        <ContextCard title="Academics" icon={<GraduationCap aria-hidden="true" />} tone="peach" overlay
          summary={(
            <>
              <dl className="academic-stats">
                {stats.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>
              <div className="academic-counts">
                <a href="#work"><strong>{projects.length}</strong> projects</a>
                <a href="#certifications"><strong>{credentials.length}</strong> credentials</a>
              </div>
            </>
          )}>
          <ul className="academic-programs">
            <li><strong>{education[0].degree}</strong><p>GRIET</p></li>
            <li><strong>{education[1].degree}</strong><p>{education[1].college}</p></li>
          </ul>
        </ContextCard>
        <ContextCard title="My Focus" icon={<Braces aria-hidden="true" />} tone="lavender" overlay
          summary="Software engineering, full-stack development, AI and data science.">
          <ul className="focus-list">
            {focus.map(({ title, description, Icon }) => (
              <li key={title}>
                <Icon size={16} aria-hidden="true" />
                <div><strong>{title}</strong><p>{description}</p></div>
              </li>
            ))}
          </ul>
        </ContextCard>
        <ContextCard title="Project Interests" icon={<FolderOpen aria-hidden="true" />} tone="blue" overlay
          summary={<ul className="tags about-tags" aria-label="Project interests">{interests.map((item) => <li key={item}>{item}</li>)}</ul>}>
          Recent work spans deepfake detection, voice appointment booking, air-quality prediction and airspace monitoring.
        </ContextCard>
        <ContextCard title="Location" icon={<MapPin aria-hidden="true" />} tone="mint" overlay
          summary={<><strong>{profile.location}</strong><p>Open to Hyderabad-based and remote opportunities.</p></>}>
          Interested in entry-level roles in software development, AI/ML and data science.
        </ContextCard>
      </Reveal>
    </section>
  );
}
