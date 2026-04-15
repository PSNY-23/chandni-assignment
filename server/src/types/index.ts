
export interface AggRes {
  data: {
    searchId: string;
    provider: string;
    success: boolean;
    result: AggregatorResult;
  };
}

export interface AggregatorResult {
  journeys: Record<string, { sector: string }>;
  sectors: {};
  searchQuery: {};
  metadata: {
    airportDetail: {
      GOI: {
        code: "GOI";
        name: "Dabolim Airport";
        city: "Goa";
        country: "India";
        countryCode: "IN";
      };
      
      COK: {
        code: "COK";
        name: "Cochin International Airport";
        city: "Kochi";
        country: "India";
        countryCode: "IN";
      };
    };
    airlineDetail: {
      QR: {
        code: "QR";
        name: "Qatar Airways";
      };
      MS: {
        code: "MS";
        name: "Egypt Air";
      };
      
    };
  };
  provider: string;
}



export interface Airport {
  code: string;
  terminal?: string;
  zoneId: string;
  time: string; 
}

export interface FlightSegment {
  sequence: number;
  flightId: string;
  fltNo: string;
  airlineCode: string;
  departureAirport: Airport;
  arrivalAirport: Airport;
  durationInMin: number;
  aircraftType?: string;
  stops: any; 
}

export interface FarePrice {
  CTC: string; 
  pricePerAdult: string;
  tax?: string;
}

export interface Fare {
  fareId: string;
  fareGroup: string;
  price: FarePrice;
  fareIdentifiers: {
    cabinType: string;
    brandName: string;
  };
  baggages: Array<{
    type: string;
    desc: string;
    qty: string;
  }>;
}

export interface FlightOption {
  flUnqiueId: string;
  flights: FlightSegment[];
  fares: Fare[];
  otherDetails: {
    totalStops: number;
    lowestPrice: string;
    departureTime: string;
    arrivalTime: string;
    airline: string[];
    totalDurationInMin: number;
  };
}


