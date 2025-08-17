import { Component, OnInit } from '@angular/core';
import { ReservationService } from './reservation.service';
import { FormGroup, FormsModule } from '@angular/forms';
import { CommonModule, NgIf } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router'; 




@Component({
  selector: 'app-reservation-history',
  imports:[FormsModule, CommonModule, RouterLink, RouterOutlet],
  templateUrl: './reservation-history.component.html',
  styleUrls: ['./reservation-history.component.css']
})
export class ReservationHistoryComponent implements OnInit {
  upcoming: any[] = [];
  past: any[] = [];
  showPassengers: { [key: string]: boolean } = {};

  constructor(private service: ReservationService) {}

  ngOnInit(): void {
    const allReservations = this.service.getReservations();
    this.upcoming = allReservations.filter(res => res.status === 'upcoming');
    this.past = allReservations.filter(res => res.status === 'completed' || res.status === 'cancelled');
  }

  togglePassengers(resId: string): void {
    this.showPassengers[resId] = !this.showPassengers[resId];
  }

  cancelReservation(res: any): void {
    if (confirm('Are you sure you want to cancel this reservation?')) {
      res.status = 'cancelled';
      res.cancelledDate = new Date().toISOString().split('T')[0];
    }
  }

  downloadTicket(res: any): void {
    if (!res.isPaid) {
      alert('Ticket will be available after full payment.');
    } else {
      alert(`Downloading ticket for Reservation ID: ${res.id}`);
    }
  }
}
