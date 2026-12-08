// Allows us to import the station data from the JSON file 
import stations from "../data/stations.json" with { type: "json" };

//We can then later export these functions into another file 

//export function getAllStations(stations) {
function AllStations() {
    console.log("All stations:", stations);
}

AllStations();

//}

 function getAllStationNames() {
  console.log ( "All station names:", stations.map(station => station.name));
}

getAllStationNames();
