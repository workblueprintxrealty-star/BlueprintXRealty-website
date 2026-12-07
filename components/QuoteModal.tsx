"use client";

import { useId, useState, type FormEvent } from "react";
import { bhkTypes } from "@/lib/data";
import { submitLead, validateLead, type LeadErrors } from "@/lib/leads";
import { whatsappLink } from "@/lib/site";
import { Arrow } from "./Icons";
import LeadFields from "./LeadFields";
import Modal from "./Modal";

/** Ask for a price quote / cost sheet on a specific project and configuration. */
export default function QuoteModal({
  open,
  onClose,
  projectName,
  areaName,
  configurations,
}: {
  open: boolean;
  onClose: () => void;
  projectName: string;
  areaName?: string;
  configurations: string;
}) {
  const uid = useId();
  const options = [...bhkTypes(configurations).map((n) => `${n} BHK`), "All options"];
  const [config, setConfig] = useState<string>(options[0] ?? "All options");
  const [errors, setErrors] = useState<LeadErrors>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const next = validateLead(data);
    setErrors(next);
    if (Object.keys(next).length) return;
    setState("sending");
    await submitLead("quote", { ...data, project: projectName, configuration: config });
    setState("done");
  }

  const close = () => {
    onClose();
    window.setTimeout(() => {
      setState("idle");
      setConfig(options[0] ?? "All options");
    }, 300);
  };

  return (
    <Modal open={open} onClose={close} title={`Request a quote for ${projectName}`}>
      {state === "done" ? (
        <div className="modal__done" role="status">
          <p className="eyebrow">Quote requested</p>
          <h2 className="display display-m">{projectName}</h2>
          <p className="lede">
            An advisor will share the current cost sheet, payment schedule, and availability for {config} shortly.
          </p>
          <a
            className="btn btn--solid"
            href={whatsappLink(
              `Hello, I requested a quote for ${projectName}${areaName ? ` (${areaName})` : ""} — ${config}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get quote on WhatsApp <Arrow />
          </a>
        </div>
      ) : (
        <>
          <p className="eyebrow">Price &amp; availability</p>
          <h2 className="display display-m">{projectName}</h2>
          <p className="modal__intro">
            Request an all-inclusive cost sheet, floor-rise details, and current inventory.
          </p>

          <form className="form" onSubmit={onSubmit} noValidate>
            <div className="field">
              <span className="picker__label">Configuration</span>
              <div className="picker" role="radiogroup" aria-label="Configuration">
                {options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    role="radio"
                    aria-checked={config === opt}
                    className="chip"
                    onClick={() => setConfig(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
            <LeadFields errors={errors} />
            <div className="field">
              <label htmlFor={`${uid}-note`}>Preferences (optional)</label>
              <input
                id={`${uid}-note`}
                name="note"
                placeholder="Preferred floor, view, or timeline…"
              />
            </div>
            <div className="form__foot">
              <button type="submit" className="btn btn--solid" disabled={state === "sending"}>
                {state === "sending" ? "Sending…" : "Request quote"} <Arrow />
              </button>
            </div>
          </form>
        </>
      )}
    </Modal>
  );
}
