// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-admin-train-management',
//   imports: [],
//   templateUrl: './admin-train-management.component.html',
//   styleUrl: './admin-train-management.component.css'
// })
// export class AdminTrainManagementComponent {

// }

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EditTrainComponent } from '../edit-train/edit-train.component';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { NavbarComponent } from '../Navbar/navbar';

@Component({
  selector: 'app-train-management',
  standalone: true,
  imports: [CommonModule, FormsModule, EditTrainComponent, HttpClientModule,NavbarComponent],
  templateUrl: './admin-train-management.component.html',
  styleUrl: './admin-train-management.component.css',
})
export class AdminTrainManagementComponent implements OnInit {
  search = {
    trainNumber: '',
    origin: '',
    destination: '',
    date: ''
  };

  trains: any[] = [];
  selectedTrain: any = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadTrainData();
  }

  loadTrainData() {
    this.http.get<any[]>('http://localhost:8080/trains/list').subscribe(data => {
      this.trains = data;
    });
  }

  get filteredTrains() {
    return this.trains.filter(train => {
      const matchesTrainNumber = !this.search.trainNumber || train.trainNumber.includes(this.search.trainNumber);
      const matchesOrigin = !this.search.origin || train.origin.toLowerCase().includes(this.search.origin.toLowerCase());
      const matchesDestination = !this.search.destination || train.destination.toLowerCase().includes(this.search.destination.toLowerCase());
      const matchesDate = !this.search.date || train.date === this.search.date;

      return matchesTrainNumber && matchesOrigin && matchesDestination && matchesDate;
    });
  }

  editTrain(train: any) {
    this.selectedTrain = { ...train };
    const modal = new (window as any).bootstrap.Modal(document.getElementById('editTrainModal'));
    modal.show();
  }

  updateTrain(updatedTrain: any) {
    if (!updatedTrain.id) {
      alert('❌ Cannot update: Train ID is missing.');
      return;
    }

    this.http.put(`http://localhost:3000/trains/${updatedTrain.id}`, updatedTrain).subscribe(
      () => {
        const index = this.trains.findIndex(t => t.id === updatedTrain.id);
        if (index !== -1) {
          this.trains[index] = updatedTrain;
        }
        this.selectedTrain = null;
        alert('✅ Train updated successfully (saved to server)!');
      },
      error => {
        alert('❌ Failed to update train on server.');
        console.error(error);
      }
    );
  }

  onEditCancel() {
    this.selectedTrain = null;
  }

  viewPassengers(train: any) {
    alert(`Passenger list modal would open for train: ${train.trainNumber}`);
  }

  downloadPDF() {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text('Train Report', 14, 15);

    const head = [['Train No', 'Name', 'Route', 'Time', 'Date', 'Status', 'Classes']];

    const data = this.filteredTrains.map(train => {
      const classInfo = Object.entries(train.classes)
        .map(([type, detail]: any) => `${type}: ${detail.seatsAvailable} seats - ₹${detail.price}`)
        .join('\n');

      return [
        train.trainNumber,
        train.trainName,
        `${train.origin} → ${train.destination}`,
        `${train.departureTime} → ${train.arrivalTime}`,
        train.date,
        train.status,
        classInfo
      ];
    });

    autoTable(doc, {
      head: head,
      body: data,
      startY: 25,
      styles: { fontSize: 9, cellPadding: 2 },
      headStyles: { fillColor: [0, 123, 255] },
    });

    doc.save('train-report.pdf');
  }
}


