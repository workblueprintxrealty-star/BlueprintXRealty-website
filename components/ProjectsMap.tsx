"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import Link from "next/link";
import { useEffect } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import type { Project } from "@/lib/data";
import { sized } from "@/lib/site";

type Pin = { project: Project; pos: [number, number]; area: string };

/** Champagne pin with the project name beside it. */
const pinIcon = (label: string) =>
  L.divIcon({
    className: "map-pin",
    html: `<span class="map-pin__dot"></span><span class="map-pin__label">${label.replace(/</g, "&lt;")}</span>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
    popupAnchor: [0, -10],
  });

/** Keep every visible pin in view when the filters change. */
function FitBounds({ pins }: { pins: Pin[] }) {
  const map = useMap();
  useEffect(() => {
    if (!pins.length) return;
    const b = L.latLngBounds(pins.map((p) => p.pos));
    map.fitBounds(b, { padding: [70, 70], maxZoom: 15 });
  }, [map, pins]);
  return null;
}

/**
 * Map of South Bombay with a pin per project. Rendered client-side only.
 * Tiles: OpenStreetMap (attribution required). For heavy production traffic,
 * switch the TileLayer URL to a keyed provider (e.g. MapTiler, Stadia).
 */
export default function ProjectsMap({ pins }: { pins: Pin[] }) {
  return (
    <div className="projects-map">
      <MapContainer center={[18.995, 72.825]} zoom={13} scrollWheelZoom={false} className="projects-map__canvas">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitBounds pins={pins} />
        {pins.map(({ project: p, pos, area }) => (
          <Marker key={p.slug} position={pos} icon={pinIcon(p.name)}>
            <Popup className="map-popup" closeButton={false}>
              <Link href={`/projects/${p.slug}`} className="map-popup__card">
                {/* eslint-disable-next-line @next/next/no-img-element -- Leaflet popups render outside React's image pipeline */}
                <img src={sized(p.image, 480)} alt={p.name} />
                <span className="map-popup__body">
                  <strong>{p.name}</strong>
                  <span>
                    {area} · {p.configurations.replace(" Residences", "")}
                  </span>
                  <em>View residence</em>
                </span>
              </Link>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      <p className="projects-map__note">Pin positions are approximate.</p>
    </div>
  );
}
