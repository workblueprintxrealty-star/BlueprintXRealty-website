import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd, { breadcrumbLd } from "./JsonLd";
import Parallax from "./Parallax";

export type Crumb = { name: string; href: string };

export default function PageHero({
  image,
  eyebrow,
  title,
  lede,
  crumbs = [],
  short,
  ledeStrong,
  children,
}: {
  image: string;
  eyebrow?: string;
  title: ReactNode;
  lede?: string;
  crumbs?: Crumb[];
  short?: boolean;
  /** Renders the lede as a bold tagline (project pages). */
  ledeStrong?: boolean;
  children?: ReactNode;
}) {
  const trail = [{ name: "Home", href: "/" }, ...crumbs];
  return (
    <section className={`page-hero${short ? " page-hero--short" : ""}`}>
      <Parallax className="page-hero__media">
        <Image src={image} alt="" fill preload sizes="100vw" quality={85} />
      </Parallax>
      <div className="container page-hero__content">
        {crumbs.length > 0 && (
          <>
            <ol className="breadcrumbs" aria-label="Breadcrumb">
              {trail.map((c, i) => (
                <li key={c.href}>{i < trail.length - 1 ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}</li>
              ))}
            </ol>
            <JsonLd data={breadcrumbLd(trail)} />
          </>
        )}
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="display display-l">{title}</h1>
        {lede && <p className={`lede${ledeStrong ? " lede--strong" : ""}`}>{lede}</p>}
        {children}
      </div>
    </section>
  );
}
