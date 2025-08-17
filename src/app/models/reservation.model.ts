export interface Reservation {
  id: number;
  passengerName: string;
  travelDate: Date;
  status: 'Upcoming' | 'Past' | 'Canceled' | 'CheckedIn';
  ticketAmount: number;
}

