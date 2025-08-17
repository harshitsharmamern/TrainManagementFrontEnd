// src/app/home/home.component.ts
import { Component } from '@angular/core';
import { FormBuilder, Validators, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { RouterLinkActive } from '@angular/router';

@Component({
  selector: 'navbar',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule,FormsModule,RouterLinkActive],
  templateUrl: './Navbar.html',
  styleUrls: ['./Navbar.css'] 
})
export class NavbarComponent {
    user :any;

    ngOnInit() {
        const passengerData = localStorage.getItem('passenger');
        this.user = passengerData ? JSON.parse(passengerData) : null; 
        console.log(this.user);
        
    }
}