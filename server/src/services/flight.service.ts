import { AggRes } from "../models/agg-res";
import { Airport } from "../models/airport";
import { Selection } from "../models/selection";
import type { SearchQuery } from "../zod/flight.schema";

export const searchFlights = async (searchQuery: SearchQuery) => {
  const flightAggregatorURL = process.env.FLIGHT_AGGREGATOR_URL;

  if (!flightAggregatorURL) {
    throw new Error("Missing Environment variables");
  }

  console.time("Aggregator Fetch");
  let response;
  try {
    response = await fetch(flightAggregatorURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ searchQuery }),
    });
  } catch (err) {
    console.error("Fetch to aggregator failed:", err);
    throw new Error(`Failed to contact aggregator: ${err instanceof Error ? err.message : String(err)}`);
  }

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Aggregator response not ok:", response.status, errorText);
    throw new Error(`Aggregator failed with status ${response.status}`);
  }

  const responseData = (await response.json()) as any;
  console.timeEnd("Aggregator Fetch");
  const { searchId, provider } = responseData.data || {};

  if (!searchId) {
    throw new Error("No searchId found in response");
  }

  // Collecting all unique airport codes
  const uniqueIataCodes = new Set<string>();
  const sectors = responseData.data?.result?.sectors || {};

  for (const sectorId in sectors) {
    const flightsObj = sectors[sectorId];
    for (const flightId in flightsObj) {
      const flight = flightsObj[flightId];
      if (flight.flights) {
        for (const segment of flight.flights) {
          if (segment.departureAirport?.code)
            uniqueIataCodes.add(segment.departureAirport.code);
          if (segment.arrivalAirport?.code)
            uniqueIataCodes.add(segment.arrivalAirport.code);
        }
      }
    }
  }

  // Fetch all airports in one go
  const airports = await Airport.find({
    iata: { $in: Array.from(uniqueIataCodes) },
  }).lean();
  const airportMap = new Map(airports.map((a: any) => [a.iata, a]));

  // Enrich airport data synchronously
  for (const sectorId in sectors) {
    const flightsObj = sectors[sectorId];
    for (const flightId in flightsObj) {
      const flight = flightsObj[flightId];
      if (flight.flights) {
        for (const segment of flight.flights) {
          // Enrich departure
          const depAirport = airportMap.get(segment.departureAirport.code);
          if (depAirport) {
            segment.departureAirport.cityName = depAirport.city;
            segment.departureAirport.name = depAirport.name;
          }
          // Enrich arrival
          const arrAirport = airportMap.get(segment.arrivalAirport.code);
          if (arrAirport) {
            segment.arrivalAirport.cityName = arrAirport.city;
            segment.arrivalAirport.name = arrAirport.name;
          }
        }
      }
    }
  }
  console.time("MongoDB Save");
  const storedData = await AggRes.findOneAndUpdate(
    { searchId },
    {
      $set: {
        searchId,
        provider,
        result: responseData.data?.result,
        createdAt: new Date(),
      },
    },
    { upsert: true, returnDocument: "after" },
  );
  console.timeEnd("MongoDB Save");

  return storedData;
};

export const selectFlight = async (
  searchId: string,
  selectedFlights: any[],
) => {
  if (!searchId || selectedFlights.length < 1) {
    throw new Error("Missing or invalid required fields");
  }

  await Selection.findOneAndUpdate(
    { searchId },
    {
      $set: {
        searchId,
        selectedFlights,
        createdAt: new Date(),
      },
    },
    { upsert: true, returnDocument: "after" },
  );

  return { searchId };
};

export const getSelectedFlightDetails = async (searchId: string) => {
  if (!searchId) {
    throw new Error("SearchId is required");
  }

  const response = await Selection.findOne({ searchId });
  const selectedFlights = response?.selectedFlights || [];

  if (selectedFlights.length === 0) {
    throw new Error("No selected flights found");
  }

  const allFlightDetails = [];

  for (const selection of selectedFlights) {
    const flUniqueId =
      (selection as any).flUnqiueId || (selection as any).flUniqueId;
    const fareId = selection.fareId;

    const aggExists = await AggRes.exists({ searchId });
    if (!aggExists) {
      throw new Error(
        "Search cache expired. No flight data found in DB to aggregate.",
      );
    }

    const pipeline = [
      { $match: { searchId } },
      {
        $project: {
          sectorsArray: { $objectToArray: "$result.sectors" },
        },
      },
      { $unwind: "$sectorsArray" },
      {
        $project: {
          flightsInSector: { $objectToArray: "$sectorsArray.v" },
        },
      },
      { $unwind: "$flightsInSector" },
      {
        $match: {
          "flightsInSector.k": flUniqueId,
        },
      },
      {
        $project: {
          flightDetails: {
            flUnqiueId: "$flightsInSector.v.flUnqiueId",
            flights: "$flightsInSector.v.flights",
            otherDetails: "$flightsInSector.v.otherDetails",
            fares: {
              $filter: {
                input: "$flightsInSector.v.fares",
                as: "fare",
                cond: { $eq: ["$$fare.fareId", fareId] },
              },
            },
          },
        },
      },
    ];
    const result = await AggRes.aggregate(pipeline);

    if (result.length > 0) {
      allFlightDetails.push(result[0].flightDetails);
    }
  }

  return allFlightDetails;
};
