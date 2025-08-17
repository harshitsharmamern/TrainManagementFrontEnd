import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ComplaintService {
  private complaints: any[] = [];
  private idCounter = 1;

  addComplaint(complaint: any): number {
    const id = this.idCounter++;
    this.complaints.push({ id, ...complaint });
    return id;
  }

  getComplaints(): any[] {
    return this.complaints;
  }
}





