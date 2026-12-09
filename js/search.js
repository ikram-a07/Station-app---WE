export function getAllStations(stations) {
return stations;
}

export function searchStations(stations, stationIdentity) {
    if (stationIdentity.toLowerCase() === stationIdentity) {
        stationIdentity = stationIdentity.toUpperCase();
    }
    const station = stations.filter(station => station.name === stationIdentity || station.code === stationIdentity);
    
    if (station.length === 0) {
        throw new Error("No stations found");
    }
    return station;
}

export function getStationByCity(stations, city) {
    const stationCity = stations.filter(stationCity => stationCity.city === city);
    console.log("Stations found in this city:", stationCity);

    if (stationCity.length === 0) {
        throw new Error ("No stations found in this city");
    }
    return stationCity;
}
