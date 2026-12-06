import Image from "next/image";
import Link from "next/link";
import { Arrow } from "./Icons";
import Reveal from "./Reveal";

export type AltRow = {
  eyebrow?: string;
  title: React.ReactNode;
  text: string;
  points?: string[];
  image: string;
  imageAlt: string;
  link?: { href: string; label: string };
};

/** Image / text rows that alternate sides: left, right, left… */
export default function AltRows({ rows, dark }: { rows: AltRow[]; dark?: boolean }) {
  return (
    <div className={`alt-rows${dark ? " alt-rows--dark" : ""}`}>
      {rows.map((r, i) => (
        <div key={i} className="alt-row">
          <Reveal className="alt-row__media">
            <Image src={r.image} alt={r.imageAlt} fill sizes="(max-width: 860px) 100vw, 50vw" />
          </Reveal>
          <Reveal className="alt-row__body" delay={0.1}>
            {r.eyebrow && <p className="eyebrow">{r.eyebrow}</p>}
            <h3 className="display display-m">{r.title}</h3>
            <p className="lede">{r.text}</p>
            {r.points && (
              <ul className="tick-list tick-list--single">
                {r.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
            {r.link && (
              <Link href={r.link.href} className="link-line">
                {r.link.label} <Arrow />
              </Link>
            )}
          </Reveal>
        </div>
      ))}
    </div>
  );
}
