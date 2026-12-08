"use client";

import { useState, type FormEvent } from "react";
import { submitLead, validateLead, type LeadErrors } from "@/lib/leads";
import { Arrow } from "./Icons";
import LeadFields from "./LeadFields";
import Reveal from "./Reveal";

/**
 * "The Blueprint Circle": a private list for new-launch alerts. Visitors pick
 * the neighbourhoods and home sizes they care about and are told first when
 * something launches there. Builds a warm, segmented list for every launch.
 */
export default function LaunchCircle({
  neighbourhoods,
  preselect,
}: {
  neighbourhoods: string[];
  /** Neighbourhood to tick by default (used on neighbourhood pages). */
  preselect?: string;
}) {
  const [areas, setAreas] = useState<string[]>(preselect ? [preselect] : []);
  const [areaError, setAreaError] = useState("");
  const [errors, setErrors] = useState<LeadErrors>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const next = validateLead(data);
    setErrors(next);
    setAreaError(areas.length ? "" : "Choose at least one neighbourhood.");
    if (Object.keys(next).length || !areas.length) return;
    setState("sending");
    await submitLead("launch-circle", {
      ...data,
      neighbourhoods: areas.join(", "),
    });
    setState("done");
  }

  return (
    <section className="section circle" id="circle">
      <div className="container circle__grid">
        <Reveal className="circle__copy">
          <p className="eyebrow">The Blueprint Circle</p>
          <h2 className="heading-sans">
            First to know,
            <br />
            <em>every new launch</em>
          </h2>
          <p className="lede">New launches in the neighbourhoods you choose, before they are public.</p>
        </Reveal>

        <Reveal className="circle__card" delay={0.1}>
          {state === "done" ? (
            <div className="form__done" role="status">
              <p className="eyebrow">Welcome</p>
              <h3 className="display display-m">You are in the Circle</h3>
              <p className="lede" style={{ marginTop: 14 }}>
                We will tell you first when something launches in {areas.join(", ")}.
              </p>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit} noValidate>
              <div className="field">
                <span className="picker__label">Where would you like to live?</span>
                <div className="picker" role="group" aria-label="Neighbourhoods">
                  {neighbourhoods.map((n) => (
                    <button key={n} type="button" className="chip" aria-pressed={areas.includes(n)} onClick={() => toggle(areas, setAreas, n)}>
                      {n}
                    </button>
                  ))}
                </div>
                {areaError && <span className="field__error">{areaError}</span>}
              </div>
              <LeadFields errors={errors} email={false} />
              <div className="form__foot">
                <button type="submit" className="btn btn--solid" disabled={state === "sending"}>
                  {state === "sending" ? "Joining…" : "Join the Circle"} <Arrow />
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
