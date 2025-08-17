import { Component, OnInit } from '@angular/core';
import { ReservationService } from './reservation.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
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
    const all = this.service.getReservations();
    this.upcoming = all.filter(r => r.status === 'upcoming');
    this.past = all.filter(r => r.status === 'completed' || r.status === 'cancelled');
  }

  togglePassengers(resId: string) {
    this.showPassengers[resId] = !this.showPassengers[resId];
  }

  cancelReservation(res: any) {
    if (confirm('Are you sure you want to cancel this reservation?')) {
      res.status = 'cancelled';
      res.cancelledDate = new Date().toISOString().split('T')[0];
    }
  }

  downloadTicket(res: any) {
    if (!res.isPaid) {
      alert('Ticket will be available after full payment.');
    } else {
      alert(`Downloading ticket for Reservation ID: ${res.id}`);
    }
  }
}
