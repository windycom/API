# Change Windy parameters

Windy parameters such as overlay, level, and forecast product use string identifiers. For example, an overlay can be `temp` and a level can be `850h`.

The current map state is available through `windyAPI.store`. Use `.get(key)` to read a value and `.set(key, value)` to change it. The store validates changes and emits an event named after the key when that value changes.

`store.set()` does not apply an invalid value and logs a warning. For `overlay` and `product`, it returns a Promise. Await it, because the change is complete only after the Promise resolves. For an invalid value, the Promise rejects with an `Error` that lists the allowed values. For other keys, `store.set()` returns `true` when the value changed and `false` otherwise.

Each product supports only some overlays. When you change `overlay`, Windy may switch to a product that supports it (for example when the current product does not support that overlay or a regional product applies). When you change `product`, the current overlay must be supported by the new product. Otherwise the Promise rejects with an `Error` that suggests a product to use. To show an overlay from a specific product, change `overlay` first and then `product`.

Use `.getAllowed(key)` for keys backed by a fixed array of allowed values. Dynamic and function-validated keys return a descriptive string instead. Note that `store.getAllowed('level')` returns all global levels across models; read the levels available for the current product and overlay with `store.get('availLevels')`, not `store.getAllowed('availLevels')`.

`windyInit(options, callback)` supports `lat`, `lon` or `lng`, `zoom`, `product`, `overlay`, and startup store options (`lang`, `level`, `particles`, `numDirection`, `graticule`, `particlesAnim`, `timestamp`, `defaultUnits`, `latlon`, `hourFormat`). Passing an incompatible `product` and `overlay` combination at startup fails map initialization and displays an error state. Change other settings through the store after initialization.

API key entitlements limit the allowed products and overlays. Free keys expose `gfs` with the `wind`, `temp`, and `pressure` overlays.

`windyAPI.store` is an event emitter. Observe changes with `.on()`, `.off()`, and `.once()`.

## Main items stored in `windyAPI.store`

| Key             | Meaning                                                                                                                                                                     |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `overlay`       | Active color weather overlay.                                                                                                                                               |
| `level`         | Active atmospheric level.                                                                                                                                                   |
| `availLevels`   | Read-only list of levels for the current product and overlay.                                                                                                               |
| `acRange`       | Accumulation duration in hours.                                                                                                                                             |
| `timestamp`     | Active forecast timestamp in milliseconds. `store.set('timestamp', ts)` does not validate bounds against the current dataset, and changes within the same UTC hour may not emit `windyAPI.broadcast`'s `paramsChanged` event. |
| `isolinesType`  | Isoline type: `pressure`, `gh`, `temp`, or `deg0`.                                                                                                                          |
| `isolinesOn`    | Whether isolines are displayed.                                                                                                                                             |
| `product`       | Active weather product or forecast model.                                                                                                                                   |
| `particlesAnim` | Particle animation mode: `on`, `off`, or `intensive`. `off` hides particles.                                                                                                |
| `particles`     | Particle rendering settings object requiring all five numeric fields (`multiplier`, `velocity`, `width`, `blending`, `opacity`), each between `0` and `2` inclusive.       |
| `graticule`     | Whether the map graticule is displayed.                                                                                                                                     |
| `latlon`        | Whether coordinates are displayed in the picker.                                                                                                                            |
| `englishLabels` | Whether map labels are forced to English.                                                                                                                                   |
| `lang`          | Interface language, or `auto` to use browser settings.                                                                                                                      |
| `defaultUnits`  | Default unit system: `unset`, `metric`, or `imperial`.                                                                                                                      |
| `hourFormat`    | Time format: `12h` or `24h`.                                                                                                                                                |
| `numDirection`  | Whether directions are shown numerically instead of as compass points.                                                                                                      |
