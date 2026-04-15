export interface SelectedFlightData {
  searchId: string;
  sectorId: string;
  flUniqueId: string;
  fareId: string;
}

export interface FlightSearchQuery {
  type: "O" | "R" ;
  className: "ECONOMY" | "BUSINESS" | "PREMIUM_ECONOMY" | "FIRST";
  ADT: string;
  CHD: string;
  INF: string;
  noOfSegments: string;
  origin: string;
  originCountry: string;
  destination: string;
  destinationCountry: string;
  departureDate: string;
  returnDate?: string;
}

export interface Airport  {
  icao: string; 
  iata: string; 
  name: string; 
  city: string; 
  state: string; 
  country: string; 
  elevation: number; 
  lat: number; 
  lon: number;
  tz: string; 
};


export interface FlightSearchResult {
  searchId: string;
  provider: string;
  success: boolean;
  result: FlightSearchResultData;
}

interface TerminalInfo {
  name: string;
  gate: string;
}

interface AirportInfo {
  code: string;
  terminal: TerminalInfo;
  zoneId: string;
  time: string;
}

interface StopInfo extends AirportInfo {
  layOverTimeInMins: number;
}

interface LayoverInformation {
  stopSequenceId: number;
  transitVisaRequired: boolean;
  transitVisaMessage: string;
  baggageReCheckInRequired: boolean;
}

export interface Flight {
  sequence: number;
  flightId: string;
  fltNo: string;
  aircraftType: string;
  airlineCode: string;
  departureAirport: AirportInfo;
  arrivalAirport: AirportInfo;
  stops: StopInfo | false;
  durationInMin: number;
  layoverInformation: LayoverInformation[];
}

interface OtherDetails {
  stops: StopInfo[];
  lowestPrice: string | number;
  departureTime: string;
  airline: string[];
  aircraftType: string[];
  airportCode: string;
  totalStops: number;
}

interface AllowedBaggage {
  piece: number;
  quantity: number;
  text: string;
  unit: string;
}

interface BaggageDetail {
  type: string;
  allowedBaggages: AllowedBaggage[];
}

interface PriceComponent {
  category: string;
  code: string;
  amount: number;
  currency: string;
}

interface PaxFare {
  paxType: string; // 'ADT' | 'CHD' | 'INF'
  paxCount: number;
  priceComponents: PriceComponent[];
}

interface Benefit {
  benefitType: string;
  value: string;
  description: string;
  shortDescription: string;
  amount: number;
  currency: string;
}

interface FarePriceInfo {
  CTC: string | number;
  SUPPLIER: string;
  pricePerAdult: string | number;
}

interface FareIdentifiers {
  cabinType: string;
  fareClass: string;
  fareBasisCode: string;
  rbd: string;
  availableSeatCount: number;
  brandName: string;
  brand: string;
}

interface Fare {
  fareId: string;
  fareGroup: string;
  baggages: Record<string, BaggageDetail[]>;
  paxFare: PaxFare[];
  benefits: Benefit[];
  price: FarePriceInfo;
  transitVisaRequired: boolean;
  refundable: boolean;
  checkInBaggageAllowed: boolean;
  fareIdentifiers: FareIdentifiers;
}

export interface SectorDetail {
  flUnqiueId: string;
  flights: Flight[];
  otherDetails: OtherDetails;
  fares: Fare[];
}

interface Journey {
  sector: string;
}

interface SearchQuery {
  type: "R" | "O" | "M";
  className: "ECONOMY" | "PREMIUM_ECONOMY" | "BUSINESS" | "FIRST" ;
  ADT: string;
  CHD: string;
  INF: string;
  noOfSegments: string;
  origin: string;
  originCountry: string;
  destination: string;
  destinationCountry: string;
  departureDate: string;
  returnDate: string;
}

interface AirportMetadata {
  code: string;
  name: string;
  city: string;
  country: string;
  countryCode: string;
}

interface AirlineMetadata {
  code: string;
  name: string;
}

interface Metadata {
  airportDetails: Record<string, AirportMetadata>;
  airlineDetails: Record<string, AirlineMetadata>;
}

interface FlightSearchResultData {
  journeys: Record<string, Journey>;
  sectors: Record<string, Record<string, SectorDetail>>;
  searchQuery: SearchQuery;
  metadata: Metadata;
  provider: string;
}

