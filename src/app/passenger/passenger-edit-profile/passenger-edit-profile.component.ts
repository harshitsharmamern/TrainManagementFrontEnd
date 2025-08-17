import { Component, OnInit } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { NavbarComponent } from '../../Navbar/navbar';
import { AuthService } from '../../services/auth.service';
import { Inject, PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-passenger-edit-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, NavbarComponent],
  templateUrl: './passenger-edit-profile.component.html',
  styleUrls: ['./passenger-edit-profile.component.css']
})
export class PassengerEditProfileComponent implements OnInit {
  editForm!: FormGroup;
  passenger: any = {};

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const storedData = localStorage.getItem('passenger');
      if (storedData) {
        this.passenger = JSON.parse(storedData);
      }
    }

    this.initForm();
  }

  private initForm(): void {
    this.editForm = this.fb.group({
      name: [this.passenger?.name || '', Validators.required],
      email: [this.passenger?.email || '', [Validators.required, Validators.email]],
      mobile: [
        this.passenger?.phoneNumber || '',
        [Validators.required, Validators.pattern(/^[0-9]{10}$/)]
      ],
      address: [this.passenger?.address || '', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.editForm.valid) {
      this.authService.EditUser(this.editForm.value).subscribe({
        next: (res) => {
          console.log('Success:', res);
          // update localStorage with latest data
          if (isPlatformBrowser(this.platformId)) {
            localStorage.setItem('passenger', JSON.stringify(res));
          }
          this.router.navigate(['/passenger/profile']);
        },
        error: (err) => console.error('Update failed:', err)
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/passenger/profile']);
  }
}
