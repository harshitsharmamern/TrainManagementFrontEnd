import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../Navbar/navbar';

@Component({
  selector: 'app-passenger-profile',
  standalone: true,
  imports: [CommonModule, RouterModule,NavbarComponent],
  templateUrl: './passenger-profile.component.html',
  styleUrls: ['./passenger-profile.component.css']
})
export class PassengerProfileComponent {


  passenger: any = {};
  ngOnInit(): void {
    // Fetch details from localStorage
    const storedData = localStorage.getItem('passenger');
    if (storedData) {
      this.passenger = JSON.parse(storedData);
    }
  }
  // passenger = {
  //   name: 'Pranjal Mishra',
  //   email: 'pranjal@example.com',
  //   mobile: '9876543210',
  //   address: 'Bangalore, Karnataka, India'
  // };
}


