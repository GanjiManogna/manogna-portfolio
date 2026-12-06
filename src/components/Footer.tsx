import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="footer container" role="contentinfo">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <a href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
    </footer>
  );
}
