import stations from "./data/stations.json" assert { type: "json" };
import getAllStations from "./search.js";

import AllStations from "./search.js";

const allStations = getAllStations(stations);


console.log("All stations:", allStations);

// async function loadAllStations(){
//     const response = await fetch("data/stations.json");
//     const stations = await response.json();
//     console.table(stations);
// }
// loadAllStations();

