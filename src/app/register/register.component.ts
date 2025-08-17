import { Component } from '@angular/core';

import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';   // ✅ Import here

import { AuthService } from '../services/auth.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  constructor(private userService: AuthService , private router: Router){}
  user = {
    name: '',
    dob: '',
    email: '',
    countryCode: '',
    mobile: '',
    address: '',
    password: '',
    confirmPassword: '',
    gender: ''
  };


  onSubmit(form: any) {
    // console.log('Form submitted:', this.user);
    this.userService.register(this.user).subscribe(
      {
        next : (res)=>{
          console.log("added sucssesfully", res);
          this.router.navigate(['/passenger/booktrain']);

        },
        error : (err)=>{
          console.log(err);
        }
      }
    )
  }
}
