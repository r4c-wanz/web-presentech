import { MapPin } from 'lucide-react';
import { C } from '../../core/colors.js';

const STEPS = [20, 40, 60, 80];

// Padanan CustomPaint _MapPainter: grid jalan, area geofence 50m, titik POI.
export default function GeofenceMap({ height = 300 }) {
  return (
    <div className="map" style={{ height }} role="img" aria-label="Peta geofence Kantor Pusat radius 50 meter">
      <svg width="100%" height="100%" aria-hidden="true">
        {STEPS.map((p) => (
          <g key={`road-${p}`} stroke="#fff" strokeWidth="20">
            <line x1={`${p}%`} x2={`${p}%`} y1="0" y2="100%" />
            <line x1="0" x2="100%" y1={`${p}%`} y2={`${p}%`} />
          </g>
        ))}
        {STEPS.map((p) => (
          <g key={`thin-${p}`} stroke="#D7E1F0" strokeWidth="1">
            <line x1={`${p}%`} x2={`${p}%`} y1="0" y2="100%" />
            <line x1="0" x2="100%" y1={`${p}%`} y2={`${p}%`} />
          </g>
        ))}
        <circle cx="51%" cy="51%" r={Math.min(60, height * 0.3)} fill={C.navy} fillOpacity="0.10" stroke={C.navy} strokeWidth="1.5" />
        <circle cx="51%" cy="51%" r="4" fill={C.navy} />
        <circle cx="18%" cy="25%" r="5" fill={C.cyan} />
        <circle cx="82%" cy="72%" r="5" fill={C.cyan} />
      </svg>
      <div className="map-pin">
        <MapPin size={30} color={C.navy} />
        <span className="sm strong" style={{ color: C.navy }}>Kantor Pusat (50m)</span>
      </div>
      <div className="map-gps">GPS Terkunci • ±4m</div>
    </div>
  );
}
