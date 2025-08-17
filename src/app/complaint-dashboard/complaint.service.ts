import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Complaint, ComplaintAction } from './complaint.model';

@Injectable({ providedIn: 'root' })
export class ComplaintService {
  private complaints: Complaint[] = [
    {
      id: 'C001',
      customerName: 'Anshita Jati',
      submissionDate: '2025-07-22',
      category: 'Technical',
      status: 'New',
      assignedTo: '',
      actions: []
    },
    {
      id: 'C002',
      customerName: 'Rahul Mehta',
      submissionDate: '2025-07-20',
      category: 'Billing',
      status: 'Assigned',
      assignedTo: 'Priya Sharma',
      actions: []
    },
       {
      id: 'C003',
      customerName: 'Lucky',
      submissionDate: '2025-08-20',
      category: 'Billing',
      status: 'New',
      assignedTo: 'Karan',
      actions: []
    },
       {
      id: 'C004',
      customerName: 'Swati Singu',
      submissionDate: '2025-07-29',
      category: 'Billing',
      status: 'Assigned',
      assignedTo: 'Siddharth',
      actions: []
    },
       {
      id: 'C005',
      customerName: 'Tanmay Patel',
      submissionDate: '2025-08-10',
      category: 'Billing',
      status: 'New',
      assignedTo: 'Harsh',
      actions: []
    },
       {
      id: 'C006',
      customerName: 'Yash',
      submissionDate: '2025-07-17',
      category: 'Billing',
      status: 'Assigned',
      assignedTo: 'Vikas',
      actions: []
    }
  ];

  private complaintsSubject = new BehaviorSubject<Complaint[]>(this.complaints);

  getComplaints(): Observable<Complaint[]> {
    return this.complaintsSubject.asObservable();
  }

  updateComplaint(id: string, updates: Partial<Complaint>) {
    const index = this.complaints.findIndex(c => c.id === id);
    if (index !== -1) {
      this.complaints[index] = { ...this.complaints[index], ...updates };
      this.complaintsSubject.next(this.complaints);
    }
  }

  addAction(id: string, action: ComplaintAction) {
    const complaint = this.complaints.find(c => c.id === id);
    if (complaint) {
      complaint.actions.push(action);
      this.complaintsSubject.next(this.complaints);
    }
  }
}
