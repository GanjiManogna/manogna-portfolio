"use client";

import Image from "next/image";
import { ArrowUpRight, Award, Maximize2, X } from "lucide-react";
import { useRef, useState } from "react";
import { categories, credentials, type Credential } from "@/data/credentials";
import ContextCard from "./ContextCard";
import Reveal from "./Reveal";

const filters = ["All", ...categories] as const;
const tones = {
  "AI & ML": "lavender",
  "Software Engineering": "rose",
  "Data Science": "mint",
  "Cloud Computing": "blue",
  Networking: "peach",
} as const;

function CredentialDetails({ credential }: { credential: Credential }) {
  return (
    <>
      <p>{credential.preview}</p>
      {credential.instructor && <p>Instructor {credential.instructor} · {credential.duration}</p>}
      {credential.skills && <ul className="tags" aria-label="Skills covered">
        {credential.skills.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>}
    </>
  );
}

function VerifyLink({ credential }: { credential: Credential }) {
  if (!credential.verify) return null;

  return (
    <a className="button secondary" href={credential.verify} target="_blank" rel="noopener noreferrer">
      Verify Credential <ArrowUpRight size={15} aria-hidden="true" />
      <span className="sr-only"> for {credential.title} (opens in a new tab)</span>
    </a>
  );
}

export default function Certifications() {
  const [filter, setFilter] = useState<typeof filters[number]>("All");
  const [all, setAll] = useState(false);
  const [selected, setSelected] = useState<Credential>();
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = credentials.filter((credential) =>
    filter === "All" ? all || credential.featured : credential.category === filter,
  );

  return (
    <section id="certifications" className="section container" aria-labelledby="credentials-title">
      <Reveal className="section-heading credential-heading">
        <h2 id="credentials-title">Learning &amp; <em>Credentials</em></h2>
        <div className="project-filters credential-filters" role="group" aria-label="Filter credentials">
          {filters.map((item) => (
            <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>
          ))}
        </div>
      </Reveal>
      <p className="sr-only" role="status">{visible.length} of {credentials.length} credentials shown</p>
      <div className="credential-gallery">
        {visible.map((credential) => {
          const { title, issuer, organization, category, type, completed, asset } = credential;
          const credit = organization ? organization + " · Issued by " + issuer : issuer;
          return (
            <Reveal key={title}>
              <ContextCard
                className="credential-card"
                title={title}
                tone={tones[category]}
                icon={<Award aria-hidden="true" />}
                summary={credit}
                label={type + " · " + category}
                media={asset && (
                  <div className="credential-art" data-kind={asset.kind}>
                    <Image src={asset.src} alt="" fill sizes={asset.kind === "badge" ? "132px" : "(max-width: 500px) 100vw, (max-width: 850px) 50vw, 370px"} />
                  </div>
                )}
                footer={(
                  <>
                    <p className="credential-date" aria-hidden={completed ? undefined : true}>
                      {completed && <>Completed <time dateTime={completed.date}>{completed.label}</time></>}
                    </p>
                    <div className="credential-actions">
                      {asset && <button className="button primary" type="button" onClick={() => {
                        setSelected(credential);
                        dialog.current?.showModal();
                      }}>
                        {asset.kind === "badge" ? "View Badge" : "View Certificate"} <Maximize2 size={14} aria-hidden="true" />
                        <span className="sr-only"> for {title}</span>
                      </button>}
                      <VerifyLink credential={credential} />
                    </div>
                  </>
                )}
              >
                <p className="credential-credit">{credit}</p>
                <CredentialDetails credential={credential} />
              </ContextCard>
            </Reveal>
          );
        })}
      </div>
      {filter === "All" && (
        <button className="button secondary credential-more" type="button" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? "Show featured credentials" : "View all " + credentials.length + " credentials"}
        </button>
      )}
      <dialog className="screenshot-dialog credential-dialog" ref={dialog} aria-labelledby="credential-preview-title"
        onClose={() => setSelected(undefined)} onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <figure>
          <figcaption id="credential-preview-title">{selected?.title ?? "Credential preview"}</figcaption>
          <form method="dialog"><button type="submit" className="icon-button" aria-label="Close credential preview"><X size={20} aria-hidden="true" /></button></form>
          {selected?.asset && (
            <div className="dialog-media" data-kind={selected.asset.kind}>
              <Image src={selected.asset.src} alt={(selected.asset.kind === "badge" ? "Official badge for " : "Certificate preview for ") + selected.title}
                fill sizes={selected.asset.kind === "badge" ? "280px" : "(max-width: 950px) 90vw, 900px"} />
            </div>
          )}
          {selected && <div className="credential-dialog-details">
            <p>{selected.type} · {selected.organization ? selected.organization + " · Issued by " : ""}{selected.issuer}
              {selected.completed && <> · <time dateTime={selected.completed.date}>{selected.completed.label}</time></>}
            </p>
            <CredentialDetails credential={selected} />
            <VerifyLink credential={selected} />
          </div>}
        </figure>
      </dialog>
    </section>
  );
}
