import { Component } from '@angular/core';
import { Reservation } from '../models/reservation.model';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormGroup, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cancel-reservation',
  imports:[RouterLink, RouterOutlet, CommonModule,FormsModule],
  templateUrl: './cancel-reservation.component.html',
  styleUrls: ['./cancel-reservation.component.css']
})
export class CancelReservationComponent {
  reservations: Reservation[] = [
    {
      id: 1,
      passengerName: 'Anshita Jati',
      travelDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days ahead
      status: 'Upcoming',
      ticketAmount: 1000
    },
    {
      id: 2,
      passengerName: 'Anshita Jati',
      travelDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day past
      status: 'Past',
      ticketAmount: 800
    }
  ];

  refundMessage = '';
  selectedReservation: Reservation | null = null;

  getRefundMessage(res: Reservation): string {
    const now = new Date().getTime();
    const travelTime = new Date(res.travelDate).getTime();
    const hoursDiff = (travelTime - now) / (1000 * 60 * 60);

    if (hoursDiff >= 48) return 'Canceling now will result in a full refund.';
    if (hoursDiff >= 24) return 'Canceling now will result in a 30% refund.';
    return 'No refund available as it’s less than 24 hours before travel.';
  }

  confirmCancel(res: Reservation) {
    this.selectedReservation = res;
    this.refundMessage = this.getRefundMessage(res);
  }

  cancelReservation() {
    if (!this.selectedReservation) return;

    const now = new Date().getTime();
    const travelTime = new Date(this.selectedReservation.travelDate).getTime();
    const hoursDiff = (travelTime - now) / (1000 * 60 * 60);

    if (hoursDiff < 0) {
      alert('This reservation cannot be canceled as it is past the travel date.');
      return;
    }

    if (this.selectedReservation.status === 'CheckedIn') {
      alert('Checked-in reservations cannot be canceled.');
      return;
    }

    // Calculate refund
    let refund = 0;
    if (hoursDiff >= 48) refund = this.selectedReservation.ticketAmount;
    else if (hoursDiff >= 24) refund = this.selectedReservation.ticketAmount * 0.3;

    this.selectedReservation.status = 'Canceled';
    alert(
      refund > 0
        ? `Your reservation has been canceled. ₹${refund.toFixed(2)} will be refunded within 3-5 days.`
        : 'Your reservation has been canceled. As per policy, you are not eligible for a refund.'
    );
    this.selectedReservation = null;
  }

  downloadTicket(res: any): void {
    
      alert(`Downloading ticket for Reservation ID: ${res.id}`);
    
  }
}
