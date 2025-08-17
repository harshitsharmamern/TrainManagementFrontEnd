import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';



interface Reservation {
  reservationId: string;
  passengerName: string;
  trainNumber: string;
  trainDetails: string;
  reservationStatus: string;
}

@Component({
  selector: 'app-search',
  imports: [CommonModule, RouterLink],
  standalone: true, 
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent {
  currentPage = 1;
  itemsPerPage = 5;

  reservations: Reservation[] = [
    {
      reservationId: '101',
      passengerName: 'Ravi Kumar',
      trainNumber: '12345',
      trainDetails: 'Express - Delhi to Mumbai',
      reservationStatus: 'Confirmed'
    },
    {
      reservationId: '102',
      passengerName: 'Asha Devi',
      trainNumber: '54321',
      trainDetails: 'Local - Chennai to Bangalore',
      reservationStatus: 'Waiting'
    },
    {
      reservationId: '103',
      passengerName: 'John Smith',
      trainNumber: '67890',
      trainDetails: 'Superfast - Kolkata to Patna',
      reservationStatus: 'Confirmed'
    },
    {
      reservationId: '104',
      passengerName: 'Priya Singh',
      trainNumber: '98765',
      trainDetails: 'Intercity - Hyderabad to Pune',
      reservationStatus: 'Cancelled'
    },
    {
      reservationId: '105',
      passengerName: 'Amit Sharma',
      trainNumber: '24680',
      trainDetails: 'Mail - Lucknow to Varanasi',
      reservationStatus: 'Confirmed'
    },
    {
      reservationId: '106',
      passengerName: 'Sneha Das',
      trainNumber: '13579',
      trainDetails: 'Local - Bhopal to Indore',
      reservationStatus: 'Waiting'
    },
    {
      reservationId: '107',
      passengerName: 'Raj Patel',
      trainNumber: '11223',
      trainDetails: 'Express - Jaipur to Agra',
      reservationStatus: 'Confirmed'
    }
  ];

  get totalPages(): number {
    return Math.ceil(this.reservations.length / this.itemsPerPage);
  }

  get paginatedReservations(): Reservation[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.reservations.slice(start, start + this.itemsPerPage);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }
}