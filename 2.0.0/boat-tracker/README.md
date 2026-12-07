# Boat tracker

This example uses the Leaflet-compatible marker, polyline, popup, and layer-event APIs implemented by Windy's LeafletGL map. Loading `windy.js` provides LeafletGL and the global `L` object automatically — no external `leaflet.js` script is needed.

The included `boats.json` is custom JSON containing a `result` object whose entries have a `track` array of `[latitude, longitude]` pairs and a numeric `heading`:

```json
{
  "result": {
    "FRA18": {
      "heading": 174,
      "track": [[14.2, -29.1], [14.5, -29.4]]
    }
  }
}
```

It is not GeoJSON. A production backend should validate and return the same structure, or the client should adapt its response before rendering it.

LeafletGL implements a subset of Leaflet. Verify any additional Leaflet methods or plugins against the API version you deploy.
