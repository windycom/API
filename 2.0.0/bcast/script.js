const API_KEY = "PsLAtXpsPTZexBwUkO7Mx5I"; // REPLACE WITH YOUR KEY !!!
const FREE_OVERLAYS = ["wind", "temp", "pressure"];

const options = {
  key: API_KEY,
};

await windyInitReady;
windyInit(options, (windyAPI) => {
  const { store, broadcast } = windyAPI;
  let overlayIndex = 0;

  setInterval(() => {
    overlayIndex++;
    if (overlayIndex >= FREE_OVERLAYS.length) {
      overlayIndex = 0;
    }
    store.set("overlay", FREE_OVERLAYS[overlayIndex]).catch((error) => {
      console.error("Failed to switch overlay:", error);
    });
  }, 800);

  broadcast.on("paramsChanged", (params) => {
    console.log("Params changed:", params);
  });

  broadcast.on("redrawFinished", (params) => {
    console.log("Map was rendered:", params);
  });
});
