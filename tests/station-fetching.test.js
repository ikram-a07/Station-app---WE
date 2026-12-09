import { describe, it, expect } from "vitest";

import { getAllStations } from "../js/search.js";
import { searchStations } from "../js/search.js";
import { getStationByCity } from "../js/search.js";

 const TestStations = [
    { name: "Station A", code: "STA", city: "London" },
    { name: "Station B", code: "STB", city: "Paris" },
    { name: "Station C", code: "STC", city: "Tokyo" }
];

const TestEmptyArray = [];

describe("getAllStations", () => {

it("returns all stations in the array", () => {
    expect(getAllStations(TestStations)).toEqual(TestStations);
    expect(getAllStations(TestStations)).toHaveLength(3);
  });
})





describe("searchStations", () => {

  it ("returns the station that matches the name provided", () => {
   expect (searchStations(TestStations, "Station A")).toEqual([TestStations[0]]);
   });

   it ("returns the station that matches the code provided", () => {
   expect (searchStations (TestStations, "STA")).toEqual([TestStations[0]]);
    });

    it ("returns the station when the code is in lower case", () => {
   expect (searchStations (TestStations, "sta")).toEqual([TestStations[0]]);
   });
 
   it ("returns an error if the station name doesn't match what is provided", () => {
   expect (() => searchStations (TestStations, "Ikram")).toThrow ("No stations found");
   });

})


 describe ("getStationByCity", () => {

    it ("returns the stations that match the city provided", () => {
        expect(getStationByCity (TestStations, "London")).toEqual([TestStations[0]]);
    });

    it ("returns an error if there are no stations in that city", () => {
        expect( () => getStationByCity (TestStations, "New York")).toThrow ("No stations found in this city");
    });

 })



 
