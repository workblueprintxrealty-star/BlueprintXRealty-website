"use client";

import { useState, type FormEvent } from "react";
import { submitLead, validateLead, type LeadErrors } from "@/lib/leads";
import { whatsappLink } from "@/lib/site";
import { Arrow } from "./Icons";
import LeadFields from "./LeadFields";
import Modal from "./Modal";

const SLOTS = ["11:00 am", "1:00 pm", "3:00 pm", "5:00 pm"];

type Day = { key: string; weekday: string; date: string; month: string; label: string };

/** The next `n` days, built when the modal opens (never during prerender). */
function upcomingDays(n = 10): Day[] {
  const out: Day[] = [];
  const d = new Date();
  for (let i = 1; i <= n; i++) {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
    out.push({
      key: x.toISOString().slice(0, 10),
      weekday: x.toLocaleDateString("en-IN", { weekday: "short" }),
      date: String(x.getDate()),
      month: x.toLocaleDateString("en-IN", { month: "short" }),
      label: x.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" }),
    });
  }
  return out;
}

/** Book a private site visit: pick a day and a slot, leave details, confirm. */
export default function VisitModal({
  open,
  onClose,
  projectName,
  days,
}: {
  open: boolean;
  onClose: () => void;
  projectName: string;
  days: Day[];
}) {
  const [day, setDay] = useState<string>("");
  const [slot, setSlot] = useState<string>("");
  const [pickError, setPickError] = useState("");
  const [errors, setErrors] = useState<LeadErrors>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  const chosen = days.find((d) => d.key === day);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const next = validateLead(data);
    setErrors(next);
    setPickError(!day || !slot ? "Please choose a day and a time." : "");
    if (Object.keys(next).length || !day || !slot) return;
    setState("sending");
    await submitLead("site-visit", { ...data, project: projectName, date: day, slot });
    setState("done");
  }

  const close = () => {
    onClose();
    window.setTimeout(() => {
      setState("idle");
      setDay("");
      setSlot("");
    }, 300);
  };

  return (
    <Modal open={open} onClose={close} title={`Book a site visit to ${projectName}`}>
      {state === "done" && chosen ? (
        <div className="modal__done" role="status">
          <p className="eyebrow">Visit requested</p>
          <h2 className="display display-m">See you at {projectName}</h2>
          <p className="lede">
            {chosen.label}, {slot}. An advisor will call to confirm and will accompany you on the visit.
          </p>
          <a
            className="btn btn--solid"
            href={whatsappLink(`Hello, I have requested a site visit to ${projectName} on ${chosen.label} at ${slot}.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Confirm on WhatsApp <Arrow />
          </a>
        </div>
      ) : (
        <>
          <p className="eyebrow">Private site visit</p>
          <h2 className="display display-m">{projectName}</h2>
          <p className="modal__intro">Choose a day and time. An advisor will accompany you.</p>

          <form className="form" onSubmit={onSubmit} noValidate>
            <div className="field">
              <span className="picker__label">Day</span>
              <div className="picker picker--days" role="radiogroup" aria-label="Day">
                {days.map((d) => (
                  <button
                    key={d.key}
                    type="button"
                    role="radio"
                    aria-checked={day === d.key}
                    className="picker__day"
                    onClick={() => setDay(d.key)}
                  >
                    <span>{d.weekday}</span>
                    <strong>{d.date}</strong>
                    <span>{d.month}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="field">
              <span className="picker__label">Time</span>
              <div className="picker" role="radiogroup" aria-label="Time">
                {SLOTS.map((s) => (
                  <button key={s} type="button" role="radio" aria-checked={slot === s} className="chip" onClick={() => setSlot(s)}>
                    {s}
                  </button>
                ))}
              </div>
              {pickError && <span className="field__error">{pickError}</span>}
            </div>
            <LeadFields errors={errors} email={false} />
            <div className="form__foot">
              <button type="submit" className="btn btn--solid" disabled={state === "sending"}>
                {state === "sending" ? "Sending…" : "Request visit"} <Arrow />
              </button>
            </div>
          </form>
        </>
      )}
    </Modal>
  );
}

export { upcomingDays };
export type { Day };
