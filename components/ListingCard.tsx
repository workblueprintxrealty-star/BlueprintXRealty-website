import Image from "next/image";
import Link from "next/link";
import type { Listing } from "@/lib/data";
import { whatsappLink } from "@/lib/site";

/** Resale / rental listing in the same big-photo card style as projects. */
export default function ListingCard({
  listing,
  sizes = "(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw",
}: {
  listing: Listing;
  sizes?: string;
}) {
  const l = listing;
  return (
    <Link
      href={whatsappLink(`Hello, I am interested in the ${l.configuration} in ${l.area} (${l.type === "Rent" ? "for rent" : "resale"}).`)}
      target="_blank"
      rel="noopener noreferrer"
      className="card"
    >
      <Image src={l.image} alt={`${l.configuration} ${l.type === "Rent" ? "for rent" : "for sale"} in ${l.area}`} fill sizes={sizes} />
      <div className="card__body">
        <span className="card__kicker">{l.type === "Rent" ? "For rent" : "Resale"}</span>
        <h3 className="card__title">
          {l.configuration}, {l.area}
        </h3>
        <div className="card__meta">
          <span>{l.size}</span>
          <span>{l.price}</span>
        </div>
      </div>
    </Link>
  );
}
