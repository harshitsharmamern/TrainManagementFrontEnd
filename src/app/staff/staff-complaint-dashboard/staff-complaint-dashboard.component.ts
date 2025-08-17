import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-staff-complaint-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule],
  templateUrl: './staff-complaint-dashboard.component.html',
  styleUrls: ['./staff-complaint-dashboard.component.css']
})
export class StaffComplaintDashboardComponent implements OnInit {
  complaints: any[] = [];
  selectedComplaint: any = null;
  newAction: string = '';
  statusOptions = ['Pending', 'In Progress', 'Resolved', 'Escalated'];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<any[]>('http://localhost:3002/0').subscribe(data => {
      this.complaints = data;
    });
  }

  selectComplaint(complaint: any) {
    this.selectedComplaint = complaint;
  }

  addAction() {
    if (this.newAction.trim() !== '') {
      const timestamp = new Date().toLocaleString();
      this.selectedComplaint.actions.push({
        text: this.newAction,
        timestamp
      });
      this.newAction = '';
    }
  }
}