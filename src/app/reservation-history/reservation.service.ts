import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  getReservations() {
    return [
      {
        id: 'RES001',
        paymentId: 'PAY100',
        passengers: [
          { name: 'Alice', age: 28, gender: 'Female', proof: 'A123', seat: 'S1' },
          { name: 'Bob', age: 30, gender: 'Male', proof: 'B456', seat: 'S2' }
        ],
        train: {
          origin: 'Delhi',
          destination: 'Mumbai',
          originStation: 'NDLS',
          destinationStation: 'CSTM',
          departure: '2025-08-10 08:00',
          arrival: '2025-08-10 20:00'
        },
        amount: 1200,
        status: 'upcoming',
        isPaid: true,
        cancelledDate: null
      },
      {
        id: 'RES002',
        paymentId: 'PAY200',
        passengers: [
          { name: 'Charlie', age: 35, gender: 'Male', proof: 'C789', seat: 'A1' }
        ],
        train: {
          origin: 'Pune',
          destination: 'Hyderabad',
          originStation: 'PUNE',
          destinationStation: 'HYB',
          departure: '2025-06-01 07:00',
          arrival: '2025-06-01 13:00'
        },
        amount: 800,
        status: 'completed',
        isPaid: true,
        cancelledDate: null
      }
    ];
  }
}
