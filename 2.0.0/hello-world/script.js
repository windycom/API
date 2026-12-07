const API_KEY = "PsLAtXpsPTZexBwUkO7Mx5I"; // REPLACE WITH YOUR KEY !!!
const START_LATITUDE = 50.4;
const START_LONGITUDE = 14.3;

const options = {
  key: API_KEY,
  lat: START_LATITUDE,
  lon: START_LONGITUDE,
  zoom: 5,
};

await windyInitReady;
windyInit(options, (windyAPI) => {
  const { map } = windyAPI;

  L.popup()
    .setLatLng([START_LATITUDE, START_LONGITUDE])
    .setContent("Hello World")
    .openOn(map);
});
