# Use the weather picker

The weather picker is available at `windyAPI.picker`. Open it programmatically with `.open({ lat, lon })` and close it with `.close()`. If the programmatic picker is already open, calling `.open({ lat, lon })` again moves it and emits `pickerMoved` instead of `pickerOpened`.

Opening is asynchronous because the picker waits for its data interpolator and the map, signaling completion with `pickerOpened` (the example uses `broadcast.once('redrawFinished', ...)` to schedule opening after the first layer redraw). `.open()` returns `void` and does not validate coordinate types, ranges, or whether the point is inside the current viewport, so callers must pass valid coordinates and choose a visible location when that matters.

Subscribe with `.on()` or `.once()` to `pickerOpened`, `pickerMoved`, and `pickerClosed`. Open and move events provide `{ lat, lon, source }` (with `source` set to `'picker'`). Remove subscriptions with `picker.off(id)` (or `picker.off(event, callback)`).

While the picker is open, `.getParams()` returns the same coordinate object. This includes the picker that opens when a user taps the map on a mobile device. When no picker is open, or the picker is still opening, `.getParams()` returns `null`. Raw interpolated meteorological values and the active overlay are not part of the current picker result. Read the overlay with `windyAPI.store.get('overlay')`.
