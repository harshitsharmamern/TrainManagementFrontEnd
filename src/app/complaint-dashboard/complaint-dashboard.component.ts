import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // 👈 Required for ngModel
import { ComplaintService } from './complaint.service';
import { Complaint, ComplaintAction } from './complaint.model';


@Component({
  selector: 'app-complaint-dashboard',
  standalone:true,
  imports:[CommonModule,FormsModule],
  templateUrl: './complaint-dashboard.component.html',
  styleUrls: ['./complaint-dashboard.component.css', './complaint-dashboardd.component.css']
})
export class ComplaintDashboardComponent implements OnInit {
  complaints: Complaint[] = [];
  filteredComplaints: Complaint[] = [];
  searchText: string = '';
  filterCategory: string = '';
  filterStatus: string = '';
  startDate: string = '';
  endDate: string = '';

  constructor(private complaintService: ComplaintService) {}

  ngOnInit(): void {
    this.complaintService.getComplaints().subscribe(data => {
      this.complaints = data;
      this.applyFilters();
    });
  }

  applyFilters() {
    this.filteredComplaints = this.complaints.filter(c => {
      const matchesText = this.searchText === '' || c.customerName.toLowerCase().includes(this.searchText.toLowerCase()) || c.id.toLowerCase().includes(this.searchText.toLowerCase());
      const matchesCategory = this.filterCategory === '' || c.category === this.filterCategory;
      const matchesStatus = this.filterStatus === '' || c.status === this.filterStatus;
      const inDateRange = (!this.startDate || new Date(c.submissionDate) >= new Date(this.startDate)) &&
                          (!this.endDate || new Date(c.submissionDate) <= new Date(this.endDate));
      return matchesText && matchesCategory && matchesStatus && inDateRange;
    });
  }

  assignTo(id: string, staff: string) {
    this.complaintService.updateComplaint(id, { assignedTo: staff, status: 'Assigned' });
    this.complaintService.addAction(id, { timestamp: new Date().toISOString(), detail: `Assigned to ${staff}` });
  }

  updateStatus(id: string, status: string) {
    this.complaintService.updateComplaint(id, { status });
    this.complaintService.addAction(id, { timestamp: new Date().toISOString(), detail: `Status updated to ${status}` });
  }

  logAction(id: string, detail: string, resolution: string = '') {
    this.complaintService.addAction(id, { timestamp: new Date().toISOString(), detail, resolution });
  }
}
