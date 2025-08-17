import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-complaint-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './complaint-form.component.html',
  styleUrls: ['./complaint-form.component.css']
})
export class ComplaintFormComponent implements OnInit {
  complaintForm: any;
  complaints: any[] = [];
  showComplaints = false;
  editingIndex: number | null = null;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.complaintForm = this.fb.group({
      category: ['', Validators.required],
      reservationId: ['', Validators.required],
      title: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(100)]],
      description: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(500)]],
      preference: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.complaintForm.valid) {
      const complaintData = { ...this.complaintForm.value, id: this.generateComplaintId() };
      if (this.editingIndex !== null) {
        this.complaints[this.editingIndex] = complaintData;
        this.editingIndex = null;
      } else {
        this.complaints.push(complaintData);
        alert(`Complaint submitted successfully!\nComplaint ID: ${complaintData.id}`);
      }
      this.complaintForm.reset();
    } else {
      this.complaintForm.markAllAsTouched();
    }
  }

  clearForm() {
    this.complaintForm.reset();
    this.editingIndex = null;
  }

  viewComplaints() {
    this.showComplaints = true;
  }

  editComplaint(index: number) {
    const complaint = this.complaints[index];
    this.complaintForm.patchValue({
      category: complaint.category,
      reservationId: complaint.reservationId,
      title: complaint.title,
      description: complaint.description,
      preference: complaint.preference
    });
    this.editingIndex = index;
    this.showComplaints = false;
  }

  generateComplaintId(): string {
    return 'C' + Math.floor(100000 + Math.random() * 900000);
  }
}

