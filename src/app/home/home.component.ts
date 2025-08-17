// src/app/home/home.component.ts
import { Component } from '@angular/core';
import { FormBuilder, Validators, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule,FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  userType: 'Passenger' | 'Admin' | 'Staff' = 'Passenger';
  loginForm: FormGroup;
  loginSuccess = false;

  constructor(private fb: FormBuilder,  private authservice: AuthService , private router: Router) {
    this.loginForm = this.createForm('Passenger');
  }

  switchUser(type: 'Passenger' | 'Admin' | 'Staff') {
    this.userType = type;
    this.loginForm = this.createForm(type);
    this.loginSuccess = false;
  }

  createForm(type: string): FormGroup {
    const baseValidators = [Validators.required, Validators.minLength(7)];

    let userIdValidators = [...baseValidators];
    let passwordValidators = [...baseValidators];

    if (type === 'Staff' || type === 'Admin' || type === 'Passenger') {
      userIdValidators.push(Validators.pattern(/^(?=.*[a-zA-Z])(?=.*\d).+$/)); // Alphanumeric
      passwordValidators.push(
        Validators.pattern(/^(?=.*[A-Z])(?=.*[!@#$%^&*]).{7,}$/) // One cap, one special, min 7
      );
    }

    return this.fb.group({
      userId: ['', userIdValidators],
      password: ['', passwordValidators],
    });
  }

 

  onlogin() {
     const { userId, password } = this.loginForm.value;
     
     this.authservice.login(userId, password, this.userType).subscribe(
      {
        
         next: (user: any) => {
          console.log('Login Success ✅', user);
          // save user in localStorage/sessionStorage if needed
          localStorage.setItem('passenger', JSON.stringify(user));

          this.router.navigate(['/passenger/booktrain']);  // navigate after login
        },
        error: (err : any) => {
          console.error('Login Failed ❌', err);
          alert('Invalid credentials');
        }


      })

  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.loginSuccess = true;

      // In real app, replace with API call to Spring Boot backend
      /*
      this.http.post(`http://localhost:8080/api/login`, {
        type: this.userType,
        userId: this.loginForm.value.userId,
        password: this.loginForm.value.password
      }).subscribe(response => {
        // handle success or failure here
      });
      */

      // Redirect based on userType
      sessionStorage.setItem('LoggedIn', 'true');
      setTimeout(() => {
        if(this.userType == 'Passenger'){
          window.location.href='/passenger';
        }
        else if(this.userType == 'Admin'){
          window.location.href='/admin';
        }
        else if(this.userType == 'Staff'){
          window.location.href='/staff';
        }

        // const route = this.userType.toLowerCase();
        // window.location.href = `/${route}`;
      }, 1000);
    }
  }
}