# Observe what is happening inside

Major application events are emitted by `windyAPI.broadcast`. It supports `on`, `off`, `once`, `emit`, and the `fire` alias.

Map movement events are emitted by the map itself. For example, observe `moveend` or `zoomend` with `windyAPI.map.on(...)`.

## Main broadcasts

### paramsChanged

Emitted with `(params, type)` when weather parameters such as overlay, level, product, or timestamp change (`type` is the changed `WeatherParameters` key, `'path'`, or `undefined`). Do not start intensive work here because Windy still needs to load and render data. Use `redrawFinished` instead.

### redrawFinished

Emitted with `(params)` (which can be `null`) after Windy finishes updating renderers or loading tiles for a redraw. Because it can fire more than once during a single update, the first event does not guarantee that all tiles have finished rendering.

### metricChanged

Emitted after a unit such as wind speed or temperature changes, passing `(metric, unit)`. It can also be emitted with no arguments to refresh the legend (see `redrawLayers` below).

### rqstOpen, rqstClose

Requests to open or close an internal lazy-loaded plugin. `rqstOpen` uses `(pluginIdent, params?)`; `rqstClose` uses `(pluginIdent)`.

### pluginOpened, pluginClosed

Emitted with `(pluginIdent)` after a lazy-loaded plugin opens or closes.

### redrawLayers

Asks Windy to redraw its layers. Windy does not emit it when you change settings through the API. Emit it yourself after you change the `particles` configuration object with `store.set()` (unlike `particlesAnim`, which updates automatically) or a color scale with `colors`. Also emit `metricChanged` to update the legend.
