import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ComplaintService } from '../complaint.service';

@Component({
  selector: 'app-complaint-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './complaint-form.component.html',
  styleUrls: ['./complaint-form.component.css']
})
export class ComplaintFormComponent {
  complaintForm = this.fb.group({
    trainNumber: ['', [Validators.required, Validators.pattern('^[0-9]{5}$')]],
    complaintType: ['', Validators.required],
    description: ['', [Validators.required, Validators.maxLength(200)]]
  });

  constructor(private fb: FormBuilder, private complaintService: ComplaintService) {}

  onSubmit() {
    if (this.complaintForm.valid) {
      this.complaintService.addComplaint(this.complaintForm.value);
      this.complaintForm.reset();
    }
  }
}