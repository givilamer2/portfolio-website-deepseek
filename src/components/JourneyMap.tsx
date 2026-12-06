import { useEffect } from "react";
import { MapContainer, Polyline, TileLayer, ZoomControl, useMap } from "react-leaflet";
import L from "leaflet";
import { MarkerClusterGroup } from "leaflet.markercluster";
import type { JourneyKind, JourneyStop } from "../data/profile";

const glyphs: Record<JourneyKind, string> = {
  study:
    '<path d="M3 5.25h4.5A2.5 2.5 0 0 1 10 7.75V20a3 3 0 0 0-3-3H3z"/><path d="M17 5.25h-4.5A2.5 2.5 0 0 0 10 7.75V20a3 3 0 0 1 3-3h4z"/>',
  work:
    '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/>',
  travel: '<path d="M21 3L3 10.5l7 2.5 2.5 7L21 3z"/><path d="M10 13l4.5-4.5"/>',
  award:
    '<circle cx="12" cy="8" r="5"/><path d="M8.5 12.2L7 22l5-3 5 3-1.5-9.8"/>',
  project:
    '<rect x="3" y="8" width="18" height="10" rx="4"/><path d="M8 8V6a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v2M7 18v2M17 18v2"/>',
};

const markerIcon = (kind: JourneyKind, active: boolean) =>
  L.divIcon({
    className: "map-pin-wrap",
    html: `<span class="map-pin map-pin--${kind} ${active ? "is-active" : ""}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyphs[kind]}</svg></span>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    tooltipAnchor: [0, -18],
  });

function MapFocus({
  stops,
  activeId,
  fitNonce,
  isFiltered,
}: {
  stops: JourneyStop[];
  activeId: string | null;
  fitNonce: number;
  isFiltered: boolean;
}) {
  const map = useMap();

  useEffect(() => {
    const active = stops.find((stop) => stop.id === activeId);
    const points = active
      ? active.points.map((point) => point.coords)
      : stops.flatMap((stop) => stop.points.map((point) => point.coords));

    if (!points.length) return;

    if (active) {
      if (points.length === 1) {
        map.flyTo(points[0], Math.max(map.getZoom(), 6.5), { duration: 0.85 });
      } else {
        map.flyToBounds(L.latLngBounds(points), {
          padding: [55, 55],
          maxZoom: 5,
          duration: 0.9,
        });
      }
    } else {
      map.fitBounds(L.latLngBounds(points), {
        padding: [38, 38],
        maxZoom: isFiltered ? 7 : 2.4,
        animate: true,
      });
    }
  }, [activeId, stops, fitNonce, isFiltered, map]);

  return null;
}

function ClusterLayer({
  stops,
  activeId,
  onSelect,
}: {
  stops: JourneyStop[];
  activeId: string | null;
  onSelect: (stopId: string) => void;
}) {
  const map = useMap();

  useEffect(() => {
    const group = new MarkerClusterGroup({
      showCoverageOnHover: false,
      maxClusterRadius: 46,
      disableClusteringAtZoom: 6,
      spiderfyOnMaxZoom: true,
      zoomToBoundsOnClick: true,
      removeOutsideVisibleBounds: true,
      iconCreateFunction: (cluster) => {
        const count = cluster.getChildCount();
        return L.divIcon({
          className: "map-cluster-wrap",
          html: `<span class="map-cluster">${count}</span>`,
          iconSize: L.point(36, 36),
        });
      },
    });

    const markers = stops.flatMap((stop) =>
      stop.points.map((point) => {
        const active = stop.id === activeId;
        const marker = L.marker(point.coords, {
          icon: markerIcon(stop.kind, active),
          title: point.label,
          alt: point.label,
          zIndexOffset: active ? 500 : 0,
        });
        marker.bindTooltip(point.label, {
          direction: "top",
          offset: L.point(0, -16),
          opacity: 1,
          className: "map-tooltip",
        });
        marker.on("click", () => onSelect(stop.id));
        return marker;
      }),
    );

    group.addLayers(markers);
    const clusterLayer = group as unknown as L.Layer;
    map.addLayer(clusterLayer);

    return () => {
      map.removeLayer(clusterLayer);
      group.clearLayers();
    };
  }, [activeId, map, onSelect, stops]);

  return null;
}

export function JourneyMap({
  stops,
  activeId,
  activeStop,
  fitNonce,
  isFiltered,
  onSelect,
  onReset,
}: {
  stops: JourneyStop[];
  activeId: string | null;
  activeStop: JourneyStop | null;
  fitNonce: number;
  isFiltered: boolean;
  onSelect: (stopId: string) => void;
  onReset: () => void;
}) {
  const allEuropeRoute = stops.find((stop) => stop.drawRoute)?.points.map((point) => point.coords);

  return (
    <div className="journey-map-card" id="journey-map">
      <div className="journey-map-card__head">
        <div>
          <p className="eyebrow">The route</p>
          <h3>2016 — now</h3>
        </div>
        <div className="journey-map-card__tools">
          <span className="journey-map-card__hint">Select a stop to zoom in</span>
          <button type="button" className="map-reset" onClick={onReset}>
            Reset map
          </button>
        </div>
      </div>

      <div className="map-canvas">
        <MapContainer
          center={[24, 55]}
          zoom={2}
          minZoom={1.6}
          maxZoom={9}
          scrollWheelZoom={false}
          zoomControl={false}
          worldCopyJump
          aria-label="Map of Jiaqi's study, work, project and travel stops"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            subdomains="abc"
            maxZoom={19}
          />

          <Polyline
            positions={[
              [1.3521, 103.8198],
              [52.2394, 6.8567],
            ]}
            pathOptions={{
              color: "#557b8b",
              weight: 1.2,
              opacity: 0.55,
              dashArray: "2 10",
              lineCap: "round",
            }}
            interactive={false}
          />

          {allEuropeRoute ? (
            <Polyline
              positions={allEuropeRoute}
              pathOptions={{
                color: "#b3543e",
                weight: 2.2,
                opacity: 0.78,
                dashArray: "4 8",
                lineCap: "round",
              }}
              interactive={false}
            />
          ) : null}

          <ClusterLayer stops={stops} activeId={activeId} onSelect={onSelect} />
          <MapFocus
            stops={stops}
            activeId={activeId}
            fitNonce={fitNonce}
            isFiltered={isFiltered}
          />
          <ZoomControl position="bottomright" />
        </MapContainer>
      </div>

      <div className="map-detail" aria-live="polite">
        {activeStop ? (
          <>
            <div className="map-detail__top">
              <span className={`type-tag type-tag--${activeStop.kind}`}>{activeStop.kind}</span>
              <span className="map-detail__date">{activeStop.date}</span>
            </div>
            <h4>{activeStop.title}</h4>
            <p className="map-detail__place">{activeStop.place}</p>
            <p className="map-detail__desc">{activeStop.description}</p>
          </>
        ) : (
          <div className="map-detail__empty">
            <span className="map-detail__cross" aria-hidden="true" />
            <p>
              <strong>Pick a stop.</strong> Hover the pins for a place name, or choose a moment
              from the timeline.
            </p>
          </div>
        )}
      </div>

      <p className="map-footnote">
        Approximate locations; the route is illustrative. Map data from OpenStreetMap.
      </p>
    </div>
  );
}
