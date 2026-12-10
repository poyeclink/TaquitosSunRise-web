"use client";

import "leaflet/dist/leaflet.css";
import type { LatLngBoundsExpression, Map as LeafletMap, Marker } from "leaflet";
import { useEffect, useRef, useState } from "react";
import type { Location } from "@/core/domain/restaurant/location";
import type { Locale } from "@/core/domain/shared/locale";
import { locationsContent } from "@/presentation/components/locations/locations-content";
import styles from "@/presentation/components/locations/locations.module.css";

const TILES = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
const FOCUS_ZOOM = 15;

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Mapa de OpenStreetMap con un pin de la marca por sucursal. Leaflet se descarga solo
 * en el navegador y solo en esta página. El pin elegido se marca y el mapa vuela hacia él;
 * sin elección, el encuadre muestra todas las sucursales.
 */
export function LocationsMap({
  locations,
  selectedId,
  highlightedId,
  onSelect,
  locale,
}: {
  locations: readonly Location[];
  selectedId: string | null;
  highlightedId: string | null;
  onSelect: (id: string) => void;
  locale: Locale;
}) {
  const copy = locationsContent[locale].locationsFinder;
  const pinSrc = copy.pinIcon.src;
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const markers = useRef(new Map<string, Marker>());
  const bounds = useRef<LatLngBoundsExpression>([]);
  const select = useRef(onSelect);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    select.current = onSelect;
  }, [onSelect]);

  // Crea el mapa una vez por lista de sucursales.
  useEffect(() => {
    let cancelled = false;
    let instance: LeafletMap | null = null;
    const pins = markers.current;

    import("leaflet").then((L) => {
      if (cancelled || !container.current) return;
      instance = L.map(container.current, {
        zoomControl: false,
        // La rueda del mouse y el arrastre con un dedo se dejan al scroll de la página.
        scrollWheelZoom: false,
        dragging: !L.Browser.mobile,
        attributionControl: false,
      });
      L.control.zoom({ position: "bottomright", zoomInTitle: "Acercar", zoomOutTitle: "Alejar" }).addTo(instance);
      L.control.attribution({ position: "bottomleft", prefix: false }).addTo(instance);
      L.tileLayer(TILES, { maxZoom: 19, attribution: ATTRIBUTION }).addTo(instance);

      locations.forEach((location, index) => {
        const { lat, lng } = location.coordinates;
        const name = escapeHtml(location.name);
        const marker = L.marker([lat, lng], {
          title: `Sunrise Taquitos ${location.name}`,
          alt: `Sunrise Taquitos ${location.name}`,
          riseOnHover: true,
          icon: L.divIcon({
            className: styles.marker,
            iconSize: [0, 0],
            html: `<span class="${styles.pin}" style="--i:${index}"><span class="${styles.pinHead}"><span class="${styles.pulse}"></span><img src="${pinSrc}" alt=""></span><span class="${styles.pinLabel}">${name}</span></span>`,
          }),
        });
        marker.on("click", () => select.current(location.id));
        marker.addTo(instance!);
        pins.set(location.id, marker);
      });

      bounds.current = locations.map(({ coordinates }) => [coordinates.lat, coordinates.lng] as [number, number]);
      instance.fitBounds(bounds.current, { padding: [72, 72], maxZoom: FOCUS_ZOOM });
      map.current = instance;
      setReady(true);
    });

    return () => {
      cancelled = true;
      instance?.remove();
      pins.clear();
      map.current = null;
      setReady(false);
    };
  }, [locations, pinSrc]);

  // Marca el pin elegido y el que tiene el cursor encima de su tarjeta.
  useEffect(() => {
    markers.current.forEach((marker, id) => {
      const el = marker.getElement();
      el?.classList.toggle(styles.selected, id === selectedId);
      el?.classList.toggle(styles.active, id === selectedId || id === highlightedId);
      marker.setZIndexOffset(id === selectedId ? 1000 : id === highlightedId ? 500 : 0);
    });
  }, [ready, selectedId, highlightedId]);

  // Vuela a la sucursal elegida, o vuelve a mostrarlas todas.
  useEffect(() => {
    const instance = map.current;
    if (!ready || !instance) return;
    const animate = !reducedMotion();
    const location = locations.find(({ id }) => id === selectedId);
    if (location) {
      const { lat, lng } = location.coordinates;
      instance.flyTo([lat, lng], FOCUS_ZOOM, { animate, duration: 1.1 });
    } else {
      instance.flyToBounds(bounds.current, { animate, duration: 1.1, padding: [72, 72], maxZoom: FOCUS_ZOOM });
    }
  }, [ready, selectedId, locations]);

  return (
    <div className="relative size-full">
      <div ref={container} role="region" aria-label={copy.mapLabel} className={`${styles.map} size-full`} />
      {!ready && (
        <p className="absolute inset-0 grid place-items-center bg-white text-sm font-bold text-charcoal/80" role="status">
          {copy.loading}
        </p>
      )}
    </div>
  );
}
