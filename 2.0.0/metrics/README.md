# Change units

Metrics are registered in `windyAPI.store` during initialization. Their keys use the `metric_<name>` format. For example, use `metric_wind` for wind-speed units.

Read the selected unit with `store.get('metric_wind')`, list its allowed units with `store.getAllowed('metric_wind')`, and change it with `store.set('metric_wind', unit)`.

Common metric keys:

| Key               | Units                             |
| ----------------- | --------------------------------- |
| `metric_temp`     | `°C`, `°F`                        |
| `metric_wind`     | `kt`, `bft`, `m/s`, `km/h`, `mph` |
| `metric_rain`     | `mm`, `in`                        |
| `metric_snow`     | `cm`, `in`                        |
| `metric_pressure` | `hPa`, `mmHg`, `inHg`             |
| `metric_waves`    | `m`, `ft`                         |
| `metric_currents` | `kt`, `m/s`, `km/h`, `mph`        |
| `metric_distance` | `km`, `mi`, `NM`                  |
| `metric_altitude` | `m`, `ft`                         |

`store.getAllowed(key)` returns the current list of units. Reading or writing a key that does not exist throws an error. Passing an invalid unit to `store.set()` on an existing metric key does not throw — it returns `false` and logs a warning.

The global `metricChanged` broadcast receives the short metric identifier (without the `metric_` prefix) and its new unit — for example `('wind', 'bft')`.

Selected units are persisted in `localStorage` when available. A regular `store.set('metric_wind', 'bft')` call returns `false` and does not emit `metricChanged` if `'bft'` is already active (for example, on a subsequent page reload; pass `{ forceChange: true }` to emit it anyway). On a fresh load, this example switches `metric_wind` to `bft`, updates the wind legend on the map, and logs the initial unit, available units, and the `metricChanged` event to the browser console. Open DevTools to see the logged output.
