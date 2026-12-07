const API_KEY = "PsLAtXpsPTZexBwUkO7Mx5I"; // REPLACE WITH YOUR KEY !!!
const MARKER_SIZE = 24;
const TRACK_WEIGHT = 2;

const options = {
  key: API_KEY,
  lat: 14,
  lon: -29,
  zoom: 4,
};

await windyInitReady;
windyInit(options, async (windyAPI) => {
  const { map } = windyAPI;

  const MARKER_ICON_URL = `data:image/svg+xml;utf8,${encodeURIComponent(`<svg width="100%" height="100%" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg" style="fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:1.41421;">
        <path d="M4.784,13.635c0,0 -0.106,-2.924 0.006,-4.379c0.115,-1.502 0.318,-3.151 0.686,-4.632c0.163,-0.654 0.45,-1.623 0.755,-2.44c0.202,-0.54 0.407,-1.021 0.554,-1.352c0.038,-0.085 0.122,-0.139 0.215,-0.139c0.092,0 0.176,0.054 0.214,0.139c0.151,0.342 0.361,0.835 0.555,1.352c0.305,0.817 0.592,1.786 0.755,2.44c0.368,1.481 0.571,3.13 0.686,4.632c0.112,1.455 0.006,4.379 0.006,4.379l-4.432,0Z" style="fill:rgb(0,46,252);"/><path d="M5.481,12.731c0,0 -0.073,-3.048 0.003,-4.22c0.06,-0.909 0.886,-3.522 1.293,-4.764c0.03,-0.098 0.121,-0.165 0.223,-0.165c0.103,0 0.193,0.067 0.224,0.164c0.406,1.243 1.232,3.856 1.292,4.765c0.076,1.172 0.003,4.22 0.003,4.22l-3.038,0Z" style="fill:rgb(255,255,255);fill-opacity:0.846008;"/>
    </svg>`)}`;

  const boatIcon = (heading) =>
    L.divIcon({
      className: "",
      html: `<img src="${MARKER_ICON_URL}" width="100%" height="100%" style="transform: rotateZ(${heading}deg);" />`,
      iconSize: [MARKER_SIZE, MARKER_SIZE],
      iconAnchor: [MARKER_SIZE / 2, MARKER_SIZE / 2],
    });

  try {
    const response = await fetch("boats.json");
    if (!response.ok) {
      throw new Error(`Boat request failed with status ${response.status}`);
    }

    const payload = await response.json();
    if (
      !payload?.result ||
      typeof payload.result !== "object" ||
      Array.isArray(payload.result)
    ) {
      throw new TypeError("Boat response does not contain a result object");
    }

    let hue = 0;
    for (const [boatName, boat] of Object.entries(payload.result)) {
      if (!Array.isArray(boat.track) || boat.track.length === 0) {
        throw new TypeError(`Boat "${boatName}" does not contain a track`);
      }

      hue = (hue + 60) % 360;

      const layer = L.polyline(boat.track, {
        color: `hsl(${hue}, 100%, 45%)`,
        weight: TRACK_WEIGHT,
      }).addTo(map);

      layer.on("mouseover", () => {
        layer.setStyle({ weight: 4 });
      });

      layer.on("mouseout", () => {
        layer.setStyle({ weight: TRACK_WEIGHT });
      });

      const heading = Number.isFinite(boat.heading) ? boat.heading : 0;
      const marker = L.marker(boat.track.at(-1), {
        icon: boatIcon(heading),
      }).addTo(map);
      if (!marker.getElement()) {
        throw new Error(
          `Marker element was not created for boat "${boatName}"`,
        );
      }

      marker.bindPopup(boatName);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Unable to load boats: ${message}`);
  }
});
