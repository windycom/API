const API_KEY = "PsLAtXpsPTZexBwUkO7Mx5I"; // REPLACE WITH YOUR KEY !!!
const WIND_METRIC_KEY = "metric_wind";

const options = {
  key: API_KEY,
};

await windyInitReady;
windyInit(options, (windyAPI) => {
  const { store, broadcast } = windyAPI;

  console.log("Selected wind unit:", store.get(WIND_METRIC_KEY));
  console.log("Available wind units:", store.getAllowed(WIND_METRIC_KEY));

  broadcast.on("metricChanged", (metric, unit) => {
    console.log("Metric changed:", metric, unit);
  });

  store.set(WIND_METRIC_KEY, "bft");
});
