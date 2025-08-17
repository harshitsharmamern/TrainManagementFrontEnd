import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComplaintService } from '../complaint.service';

@Component({
  selector: 'app-complaint-list',
  standalone: true,
  templateUrl: './complaint-list.component.html',
  styleUrls: ['./complaint-list.component.css'],
  imports: [CommonModule],
})
export class ComplaintListComponent {
  complaints: any[] = [];

  constructor(private complaintService: ComplaintService) {}

  ngOnInit() {
    this.complaints = this.complaintService.getComplaints();
  }
}