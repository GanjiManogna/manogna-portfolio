import { ArrowUpRight, Download } from "lucide-react";
import { resume } from "@/data/portfolio";

export default function ResumeLinks() {
  return (
    <>
      <a className="button secondary" href={resume.href} target="_blank" rel="noopener noreferrer">
        View Resume <ArrowUpRight size={17} aria-hidden="true" />
        <span className="sr-only"> (PDF, opens in a new tab)</span>
      </a>
      <a className="button secondary" href={resume.href} download={resume.filename}>
        Download Resume <Download size={17} aria-hidden="true" />
        <span className="sr-only"> (PDF)</span>
      </a>
    </>
  );
}
