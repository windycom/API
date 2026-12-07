const API_KEY = "PsLAtXpsPTZexBwUkO7Mx5I"; // REPLACE WITH YOUR KEY !!!
const options = {
  key: API_KEY,
  lat: 50.4,
  lon: 14.3,
  zoom: 5,
  product: "gfs",
  overlay: "wind",
};

await windyInitReady;
windyInit(options, (windyAPI) => {
  const { store } = windyAPI;
  const levels = store.get("availLevels");

  if (levels.length === 0) {
    throw new Error(
      "No levels are available for the selected product and overlay",
    );
  }

  let levelIndex = 0;
  setInterval(() => {
    levelIndex++;
    if (levelIndex >= levels.length) {
      levelIndex = 0;
    }
    store.set("level", levels[levelIndex]);
  }, 500);

  store.on("level", (level) => {
    console.log(`Level was changed: ${level}`);
  });
});
