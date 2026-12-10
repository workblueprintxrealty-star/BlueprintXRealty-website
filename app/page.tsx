import Image from "next/image";
import Link from "next/link";
import DeveloperMarquee from "@/components/DeveloperMarquee";
import LaunchCircle from "@/components/LaunchCircle";
import ListingCard from "@/components/ListingCard";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import RollingNumber from "@/components/RollingNumber";
import Parallax from "@/components/Parallax";
import { CtaBand, Faq, Marquee } from "@/components/Sections";
import { faqs, heroVideo, locations } from "@/lib/data";
import { photo, site } from "@/lib/site";
import { getCatalog } from "@/lib/content";

export default async function Home() {
  const { projects, listings } = await getCatalog();
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      {/* ------------------------------------------------------------ Hero */}
      <section className="hero">
        <Parallax className="hero__media">
          <Image
            src="https://ik.imagekit.io/BlueprintXRealty/blueprintx/site/hero-south-bombay-aerial-night.jpg"
            alt="Aerial view of South Bombay towers lit up at night"
            fill
            preload
            sizes="100vw"
            quality={85}
          />
          {heroVideo && (
            // Drop public/video/hero.mp4 in to replace the still with a muted, looping film.
            <video className="hero__video" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
              <source src={heroVideo} type={heroVideo.endsWith(".webm") ? "video/webm" : "video/mp4"} />
            </video>
          )}
        </Parallax>
        <div className="container hero__content">
          <div className="hero__copy">
            <h1 className="hero__title">
              <span className="hero__title-sm">The finest addresses of</span>
              <span className="hero__title-lg">South Bombay</span>
            </h1>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- Intro */}
      <section className="section section--navy intro-band">
        <div className="intro-band__media" aria-hidden="true">
          <Image src={photo("1486406146926-c627a92ad1ab")} alt="" fill sizes="100vw" quality={85} />
        </div>
        <div className="container">
          <div className="intro intro--center">
            <Reveal as="p" className="statement">
              A South Bombay advisory for the city&apos;s finest new residences, guided with{" "}
              <em>clarity and discretion.</em>
            </Reveal>
          </div>

          <div className="stats">
            {site.stats.map((s, i) => (
              <Reveal key={s.label} className="stat" delay={i * 0.08}>
                <span className="stat__value">
                  <RollingNumber value={s.value} />
                  <small>{s.suffix}</small>
                </span>
                <span className="stat__label">{s.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- Projects */}
      <section className="section section--white">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <h2 className="heading-sans heading-sans--feature">
                New <em>addresses</em>
              </h2>
            </Reveal>
            <Reveal className="section-head__aside" delay={0.1}>
              <Link href="/projects" className="link-line">
                All projects
              </Link>
            </Reveal>
          </div>

          <div className="project-grid project-grid--three">
            {featured.slice(0, 6).map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.1}>
                <ProjectCard project={p} sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 33vw" />
              </Reveal>
            ))}
          </div>
          <div className="section-more">
            <Link href="/projects" className="btn">
              All projects
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ Developers */}
      <section className="section section--navy" style={{ paddingBottom: 0 }}>
        <div className="container">
          <Reveal className="section-head section-head--center">
            <p className="eyebrow">In association with</p>
            <h2 className="display display-l">
              India&apos;s most <em>trusted</em> developers.
            </h2>
          </Reveal>
        </div>
        <DeveloperMarquee />
      </section>

      {/* -------------------------------------------- Resale & rentals */}
      <section className="section section--white">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <p className="eyebrow">Resale &amp; rentals</p>
              <h2 className="heading-sans">
                Ready homes,
                <br />
                <em>across Mumbai</em>
              </h2>
            </Reveal>
            <Reveal className="section-head__aside" delay={0.1}>
              <Link href="/resale-rentals" className="link-line">
                All homes
              </Link>
            </Reveal>
          </div>
          <div className="project-grid project-grid--three">
            {listings.slice(0, 3).map((l, i) => (
              <Reveal key={l.slug} delay={i * 0.1}>
                <ListingCard listing={l} />
              </Reveal>
            ))}
          </div>
          <div className="section-more">
            <Link href="/resale-rentals" className="btn">
              All homes
            </Link>
          </div>
        </div>
      </section>

      <LaunchCircle neighbourhoods={locations.map((l) => l.name)} />

      <Faq items={faqs.slice(0, 3)} centered />

      {/* ------------------------------------------------------- Locations */}
      <section className="section section--white home-locations">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <p className="eyebrow">Neighbourhoods</p>
              <h2 className="heading-sans heading-sans--statement">
                Know your <em>neighbourhood</em>
              </h2>
            </Reveal>
            <Reveal className="section-head__aside" delay={0.1}>
              <Link href="/locations" className="link-line">
                All neighbourhoods
              </Link>
            </Reveal>
          </div>
          <div className="loc-grid">
            {locations.slice(0, 3).map((l, i) => (
              <Reveal key={l.slug} delay={(i % 3) * 0.1}>
                <Link href={`/locations/${l.slug}`} className="loc">
                  <Image src={l.image} alt={l.name} fill sizes="(max-width: 560px) 100vw, (max-width: 960px) 50vw, 33vw" />
                  <div className="loc__body">
                    <h3>{l.name}</h3>
                    <span className="meta">{l.region}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="section-more">
            <Link href="/locations" className="btn">
              All neighbourhoods
            </Link>
          </div>
        </div>
      </section>

      <Marquee />

      <CtaBand centered />
    </>
  );
}
