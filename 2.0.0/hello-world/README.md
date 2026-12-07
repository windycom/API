# Hello world

Load the Windy API ES module from `https://api.windy.com/assets/map-forecast/2.0.0/windy.js`. The module loads Windy's LeafletGL implementation and the required CSS.

Create `<div id="windy"></div>` where the map should be rendered, then size and position it with CSS. You can also pass a `<div>` directly via `options.element`; it must either have `id="windy"` or no `id` (the initializer assigns `id="windy"` automatically). Passing an element with any other `id` fails initialization with an error and does not invoke the callback.

Because the loader is an ES module, wait for `window.windyInitReady` before calling `window.windyInit(options, callback)`. Top-level `await` requires `<script type="module">` — placing both module scripts in HTML without `async` (with `windy.js` first) ensures `window.windyInitReady` is set before your script runs. `window.windyInitReady` rejects if the loader fails to load the map library (if `windy.js` itself fails to load, `window.windyInitReady` remains `undefined`).

The `options` object must contain an API key in `key` (get your own key at [api.windy.com](https://api.windy.com/)). The initializer also supports `element`, `verbose`, `lat`, `lon` or `lng`, `zoom`, `product`, `overlay`, and startup store options (`lang`, `level`, `particles`, `numDirection`, `graticule`, `particlesAnim`, `timestamp`, `defaultUnits`, `latlon`, `hourFormat`).

The callback runs after the map is initialized and its initial weather parameters are applied. It receives the `windyAPI` object containing `map`, `store`, `picker`, `broadcast`, `utils`, `overlays`, and `colors`. See the following tutorials for changing weather parameters, listening to broadcast events, and switching overlay units.

API keys can be restricted to specific allowed domains — the demo key in `script.js` is restricted, so copying it to your own domain or `localhost` will fail authorization. If the key is missing or rejected, the callback does not run, the map element shows the error message, and the console logs it.

The loader exposes a global `L` object for the Leaflet-compatible map APIs implemented by LeafletGL. The popup used in this example is supported, but compatibility with arbitrary Leaflet APIs and plugins is not guaranteed.
