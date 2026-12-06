import Link from "next/link";
import { Arrow } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="section section--navy" style={{ minHeight: "80vh", display: "flex", alignItems: "center" }}>
      <div className="container" style={{ paddingTop: 80 }}>
        <p className="eyebrow">404</p>
        <h1 className="display display-l">
          This address <em>doesn&apos;t exist.</em>
        </h1>
        <p className="lede" style={{ margin: "28px 0 40px" }}>
          The page you are looking for may have moved. Our residences are just a click away.
        </p>
        <Link href="/projects" className="btn btn--accent">
          View residences <Arrow />
        </Link>
      </div>
    </section>
  );
}
