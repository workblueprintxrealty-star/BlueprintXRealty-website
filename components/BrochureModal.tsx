"use client";

import { useState, type FormEvent } from "react";
import { submitLead, validateLead, type LeadErrors } from "@/lib/leads";
import { whatsappLink } from "@/lib/site";
import { Arrow } from "./Icons";
import LeadFields from "./LeadFields";
import Modal from "./Modal";

/**
 * Brochure behind a short form. If a PDF exists for the project
 * (public/brochures/<slug>.pdf) it downloads straight away after submitting;
 * otherwise the visitor is offered the brochure on WhatsApp.
 */
export default function BrochureModal({
  open,
  onClose,
  projectName,
  brochureUrl,
}: {
  open: boolean;
  onClose: () => void;
  projectName: string;
  brochureUrl?: string | null;
}) {
  const [errors, setErrors] = useState<LeadErrors>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const next = validateLead(data);
    setErrors(next);
    if (Object.keys(next).length) return;
    setState("sending");
    await submitLead("brochure", { ...data, project: projectName });
    setState("done");
    if (brochureUrl) {
      const a = document.createElement("a");
      a.href = brochureUrl;
      a.download = "";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  }

  const close = () => {
    onClose();
    // reset after the close animation
    window.setTimeout(() => setState("idle"), 300);
  };

  return (
    <Modal open={open} onClose={close} title={`Download the ${projectName} brochure`}>
      {state === "done" ? (
        <div className="modal__done" role="status">
          <p className="eyebrow">Thank you</p>
          <h2 className="display display-m">{brochureUrl ? <>Your brochure is downloading</> : <>We will send it right away</>}</h2>
          <p className="lede">
            {brochureUrl
              ? "An advisor will also be in touch with current pricing and availability."
              : "An advisor will share the brochure, floor plans and current pricing with you shortly."}
          </p>
          {!brochureUrl && (
            <a
              className="btn btn--solid"
              href={whatsappLink(`Hello, please share the ${projectName} brochure.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get it on WhatsApp now <Arrow />
            </a>
          )}
        </div>
      ) : (
        <>
          <p className="eyebrow">Brochure</p>
          <h2 className="display display-m">{projectName}</h2>
          <p className="modal__intro">Floor plans, specifications and pricing, in one document.</p>
          <form className="form" onSubmit={onSubmit} noValidate>
            <LeadFields errors={errors} />
            <div className="form__foot">
              <button type="submit" className="btn btn--solid" disabled={state === "sending"}>
                {state === "sending" ? "Sending…" : "Download brochure"} <Arrow />
              </button>
            </div>
          </form>
        </>
      )}
    </Modal>
  );
}
