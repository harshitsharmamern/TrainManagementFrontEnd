// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-generate-ticket',
//   imports: [],
//   templateUrl: './generate-ticket.component.html',
//   styleUrl: './generate-ticket.component.css'
// })
// export class GenerateTicketComponent {

// }

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Component({
  selector: 'app-generate-ticket',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './generate-ticket.component.html',
  styleUrls: ['./generate-ticket.component.css']
})
export class GenerateTicketComponent implements OnInit {
  bookingData: any = {};
  pnr: string = '';
  paymentInfo: string = '';
  totalPrice: number = 0;

  ngOnInit(): void {
    const storedData = localStorage.getItem('bookingDetails');
    if (storedData) {
      this.bookingData = JSON.parse(storedData);
      // Ensure fallback/defaults
      this.bookingData.passengers ??= [];
      this.bookingData.seatNumbers ??= [];
      this.bookingData.train ??= {};
      this.bookingData.travelClass ??= 'N/A';
      this.bookingData.travelDate ??= '';
      this.bookingData.paymentMethod ??= 'N/A';
      this.bookingData.totalPrice ??= 0;
      // Generate or reuse PNR
      this.pnr = this.bookingData.pnr || this.generatePNR();
      this.bookingData.pnr = this.pnr;
      localStorage.setItem('bookingDetails', JSON.stringify(this.bookingData));
      this.paymentInfo = this.getPaymentInfo(this.bookingData);
      this.totalPrice = this.bookingData.totalPrice;
    }
  }

  generatePNR(): string {
    return Math.floor(1000000000 + Math.random() * 9000000000).toString();
  }

  getPaymentInfo(data: any): string {
    const method = data.paymentMethod?.toLowerCase();
    if (method === 'credit' || method === 'debit') {
      const card = data.cardDetails?.cardNumber || '';
      return `xxxx-xxxx-xxxx-${card.slice(-4)} (${method.toUpperCase()} Card)`;
    } else if (method === 'upi') {
      return `${data.upiDetails?.upiId || 'N/A'} (UPI)`;
    }
    return 'N/A';
  }

  downloadTicketPDF(): void {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Train E-Ticket', 80, 10);
    const train = this.bookingData.train;

    autoTable(doc, {
      startY: 20,
      head: [['PNR', 'Train No.', 'Train Name', 'From', 'To']],
      body: [[
        this.pnr,
        train.trainNumber || '',
        train.trainName || '',
        `${train.origin} (${train.originStation})`,
        `${train.destination} (${train.destinationStation})`
      ]]
    });

    autoTable(doc, {
      head: [['Departure', 'Arrival', 'Class', 'Travel Date', 'Seats']],
      body: [[
        train.departureTime || '',
        train.arrivalTime || '',
        this.bookingData.travelClass || '',
        this.bookingData.travelDate || '',
        Array.isArray(this.bookingData.seatNumbers)
          ? this.bookingData.seatNumbers.join(', ')
          : ''
      ]]
    });

    const passengerTable = this.bookingData.passengers.map((p: any, i: number) => [
      i + 1,
      `${p.firstName} ${p.middleName || ''} ${p.lastName}`.trim(),
      p.age || '',
      this.bookingData.seatNumbers[i] || 'N/A'
    ]);

    autoTable(doc, {
      head: [['S.No', 'Passenger Name', 'Age', 'Seat No']],
      body: passengerTable
    });

    autoTable(doc, {
      head: [['Payment Method', 'Payment Info', 'Total Price']],
      body: [[
        this.bookingData.paymentMethod?.toUpperCase() || '',
        this.paymentInfo,
        `₹${this.totalPrice}`
      ]]
    });

    doc.save(`Ticket_${this.pnr}.pdf`);
  }
}

