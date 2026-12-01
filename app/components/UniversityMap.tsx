"use client";

import { universityCoords } from "../data/university-coords";

// Only the fields the map actually renders — keeps the component compatible
// with both the static data module and the Supabase-backed loader.
type MapUniversity = {
  id: string;
  name: string;
  city: string;
  country: string;
  flag: string;
  tuition: string;
  strengths: string[];
};

type Props = {
  universities: MapUniversity[];
};

export default function UniversityMap({ universities }: Props) {
  const mapUniversities = universities
    .filter((u) => universityCoords[u.id])
    .map((u) => ({
      id: u.id,
      name: u.name,
      city: u.city,
      country: u.country,
      flag: u.flag,
      tuition: u.tuition,
      strengths: u.strengths.slice(0, 3),
      lat: universityCoords[u.id][0],
      lng: universityCoords[u.id][1],
    }));

  const htmlContent = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body { width: 100%; height: 100%; background: #0a0a0a; }
    #map { width: 100%; height: 100%; }

    .uni-popup { font-family: Arial, sans-serif; min-width: 210px; }
    .uni-popup-name { font-size: 13px; font-weight: 700; color: #111; margin-bottom: 2px; }
    .uni-popup-city { font-size: 11px; color: #777; margin-bottom: 6px; }
    .uni-popup-tuition { font-size: 12px; font-weight: 600; color: #C9A35C; margin-bottom: 8px; }
    .uni-popup-tags { display: flex; flex-wrap: wrap; gap: 4px; }
    .uni-popup-tag {
      font-size: 10px; background: #FBF3E4; color: #C9A35C;
      padding: 2px 7px; border-radius: 4px; font-weight: 500;
    }

    .leaflet-popup-content-wrapper {
      border-radius: 14px;
      box-shadow: 0 12px 40px rgba(0,0,0,0.18);
      border: none;
    }
    .leaflet-popup-tip-container { display: none; }
    .leaflet-popup-content { margin: 14px 16px; }

    /* hide leaflet attribution on dark bg */
    .leaflet-control-attribution { background: rgba(0,0,0,0.5) !important; color: #555 !important; }
    .leaflet-control-attribution a { color: #888 !important; }
  </style>
</head>
<body>
  <div id="map"></div>
  <script>
    // "<" is written as \\u003c so that no value can close the script element,
    // and every value is escaped before it becomes popup HTML. The catalogue is
    // our own file, so this is a second line of defence, not the first.
    const unis = ${JSON.stringify(mapUniversities).replace(/</g, "\\u003c")};
    const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    const map = L.map('map', {
      center: [51.5, 10],
      zoom: 4,
      zoomControl: false,
      scrollWheelZoom: true,
    });
    L.control.zoom({ position: 'topright' }).addTo(map);

    // Dark basemap from Esri — fits the site's dark theme.
    // Was CartoDB, which now serves an "API KEY REQUIRED" watermark instead of
    // tiles to unauthenticated callers (HTTP 200, ~2.5KB, so nothing errored).
    // Esri Canvas only has tiles up to z16: maxNativeZoom lets Leaflet upscale
    // the z16 tile beyond that instead of rendering blank squares.
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
      attribution: '&copy; <a href="https://www.esri.com">Esri</a> &copy; <a href="https://openstreetmap.org">OSM</a>',
      maxZoom: 19,
      maxNativeZoom: 16,
    }).addTo(map);

    const pinIcon = L.divIcon({
      className: '',
      html: '<div style="width:14px;height:14px;background:#C9A35C;border:2.5px solid #fff;border-radius:50%;box-shadow:0 0 0 3px rgba(201,163,92,0.35),0 2px 8px rgba(0,0,0,0.5);cursor:pointer;transition:transform .15s;"></div>',
      iconSize: [14, 14],
      iconAnchor: [7, 7],
      popupAnchor: [0, -12],
    });

    const markers = [];
    unis.forEach(u => {
      const tags = u.strengths.map(s =>
        '<span class="uni-popup-tag">' + esc(s) + '</span>'
      ).join('');

      const content =
        '<div class="uni-popup">' +
          '<div class="uni-popup-name">' + esc(u.flag) + ' ' + esc(u.name) + '</div>' +
          '<div class="uni-popup-city">' + esc(u.city) + ' · ' + esc(u.country) + '</div>' +
          '<div class="uni-popup-tuition">💶 ' + esc(u.tuition) + '</div>' +
          '<div class="uni-popup-tags">' + tags + '</div>' +
        '</div>';

      markers.push(
        L.marker([u.lat, u.lng], { icon: pinIcon })
          .bindPopup(content, { maxWidth: 260 })
          .addTo(map)
      );
    });

    // Inquadra i segnaposto effettivamente mostrati invece di aprire sempre su
    // una vista fissa dell'Europa: scegliendo un singolo paese la mappa
    // restava sul continente intero con i pin ammassati in un angolo.
    // maxZoom evita di spingersi troppo vicino quando c'è un solo ateneo.
    if (markers.length > 0) {
      map.fitBounds(L.featureGroup(markers).getBounds(), {
        padding: [48, 48],
        maxZoom: 12,
      });
    }
  </script>
</body>
</html>`;

  return (
    <iframe
      srcDoc={htmlContent}
      style={{
        width: "100%",
        height: "calc(100vh - 200px)",
        minHeight: 520,
        border: "none",
        borderRadius: 16,
        display: "block",
      }}
      title="University Map"
      sandbox="allow-scripts allow-same-origin"
    />
  );
}
