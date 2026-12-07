const API_KEY = "PsLAtXpsPTZexBwUkO7Mx5I"; // REPLACE WITH YOUR KEY !!!
const options = {
  key: API_KEY,
  lat: 50.4,
  lon: 14.3,
  zoom: 5,
};

await windyInitReady;
windyInit(options, (windyAPI) => {
  const { picker, broadcast, store } = windyAPI;

  picker.on("pickerOpened", (params) => {
    console.log("Picker opened:", params);
    console.log("Current picker position:", picker.getParams());
    console.log("Active overlay:", store.get("overlay"));
  });

  picker.on("pickerMoved", (params) => {
    console.log("Picker moved:", params);
  });

  picker.on("pickerClosed", () => {
    console.log("Picker closed");
  });

  broadcast.once("redrawFinished", () => {
    picker.open({ lat: 48.4, lon: 14.3 });
  });
});
