"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  return (
    <div className="copy-email">
      <button type="button" className="button secondary" onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setStatus("copied");
        } catch {
          setStatus("error");
        }
      }}>
        {status === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        {status === "copied" ? "Email copied" : "Copy email"}
      </button>
      <span role="status" className={status === "error" ? "copy-error" : "sr-only"}>
        {status === "copied" && "Email address copied to the clipboard."}
        {status === "error" && "Copy unavailable. You can select the email address above."}
      </span>
    </div>
  );
}
