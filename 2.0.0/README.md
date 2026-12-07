![Windy Map Forecast API preview](assets/intro4.gif)

# Map Forecast API

Map Forecast API is a JavaScript library for embedding the weather map visualizations from [Windy.com](https://www.windy.com/) in your own web pages.

Version 2.0.0 is loaded as a single ES module. Instead of classic Leaflet, it uses LeafletGL — Windy's fork of MapLibre GL with a Leaflet-compatible API wrapped around it. Because only a subset of the Leaflet API is implemented, do not assume that every Leaflet API or Leaflet plugin is supported.

The map renders into a container element with `id="windy"` — keep this id so the bundled LeafletGL styles apply correctly, then size and position it with CSS.

This directory contains self-contained Map Forecast API 2.0.0 examples. Check [https://api.windy.com/](https://api.windy.com/) for API key and product information.

Do you think any particular example or tutorial is lacking? PRs are more than welcome!

## Examples

- [Hello world](hello-world/)
- [Change Windy parameters](parameters/)
- [Observe what is happening inside](bcast/)
- [Customize the user interface](navigation/)
- [Change units](metrics/)
- [Use the weather picker](picker/)
- [Boat tracker](boat-tracker/)

## Other resources

- [Windy API homepage](https://api.windy.com/)
- [Windy API community discussion](https://community.windy.com/category/12/windy-api)
