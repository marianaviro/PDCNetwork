import { useMemo } from 'react';
import { MapContainer, TileLayer, CircleMarker, Polyline, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './BubbleMap.css';
import { computeCountryBubbles, computeConnectionLines, createRadiusScale } from '../../utils/mapUtils';

const MAP_CENTER = [-4, -68];
const MAP_ZOOM = 3;
const TILE_URL = 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
const TILE_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>';

const SINGLE_COLOR = '#0D9488';
const MULTI_COLOR = '#F97316';
const MULTI_LINE_COLOR = '#F97316';
const SELECTED_BORDER_COLOR = '#1E293B';

export default function BubbleMap({ allProjects, selectedCountry, onCountryClick }) {
  const bubbles = useMemo(() => computeCountryBubbles(allProjects), [allProjects]);
  const connectionLines = useMemo(() => computeConnectionLines(allProjects), [allProjects]);
  const radiusScale = useMemo(() => createRadiusScale(bubbles), [bubbles]);

  return (
    <MapContainer
      center={MAP_CENTER}
      zoom={MAP_ZOOM}
      className="bubble-map"
      zoomControl={true}
      scrollWheelZoom={true}
      minZoom={2}
      maxZoom={8}
    >
      <TileLayer url={TILE_URL} attribution={TILE_ATTRIBUTION} />

      {/* Connection lines (rendered first, behind bubbles) */}
      {connectionLines.map((line, index) => (
        <Polyline
          key={`line-${index}`}
          positions={line.coordinates}
          pathOptions={{
            color: MULTI_LINE_COLOR,
            weight: 1.5,
            opacity: 0.2,
            dashArray: '4 4',
          }}
        />
      ))}

      {/* Multi-country bubbles (rendered before single so single sits on top) */}
      {bubbles.map(bubble => {
        if (bubble.multiCount === 0) return null;
        const isSelected = selectedCountry === bubble.country;
        const radius = radiusScale(bubble.multiCount);
        return (
          <CircleMarker
            key={`multi-${bubble.country}`}
            center={[bubble.lat + 0.8, bubble.lng + 0.8]}
            radius={radius}
            pathOptions={{
              fillColor: MULTI_COLOR,
              fillOpacity: 0.7,
              color: isSelected ? SELECTED_BORDER_COLOR : MULTI_COLOR,
              weight: isSelected ? 3 : 1.5,
              opacity: 0.9,
            }}
            eventHandlers={{
              click: () => onCountryClick(bubble.country),
            }}
          >
            <Tooltip direction="top" offset={[0, -radius]} className="bubble-map__tooltip">
              <strong>{bubble.country}</strong>
              <br />
              {bubble.multiCount} proyecto{bubble.multiCount !== 1 ? 's' : ''} multi-país
            </Tooltip>
          </CircleMarker>
        );
      })}

      {/* Single-country bubbles */}
      {bubbles.map(bubble => {
        if (bubble.singleCount === 0) return null;
        const isSelected = selectedCountry === bubble.country;
        const radius = radiusScale(bubble.singleCount);
        return (
          <CircleMarker
            key={`single-${bubble.country}`}
            center={[bubble.lat, bubble.lng]}
            radius={radius}
            pathOptions={{
              fillColor: SINGLE_COLOR,
              fillOpacity: 0.7,
              color: isSelected ? SELECTED_BORDER_COLOR : SINGLE_COLOR,
              weight: isSelected ? 3 : 1.5,
              opacity: 0.9,
            }}
            eventHandlers={{
              click: () => onCountryClick(bubble.country),
            }}
          >
            <Tooltip direction="top" offset={[0, -radius]} className="bubble-map__tooltip">
              <strong>{bubble.country}</strong>
              <br />
              {bubble.singleCount} proyecto{bubble.singleCount !== 1 ? 's' : ''} de un país
            </Tooltip>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
