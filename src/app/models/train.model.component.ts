export interface TrainClass {
  seatsAvailable: number;
  price: number;
}

export interface Train {
  id: string;
  trainNumber: string;
  trainName: string;
  origin: string;
  destination: string;
  originStation: string;
  destinationStation: string;
  departureTime: string;
  arrivalTime: string;
  date: string;
  status: string;
  amenities: string[];
  classes: {
    AC?: TrainClass;
    Sleeper?: TrainClass;
    General?: TrainClass;
  };
} 

