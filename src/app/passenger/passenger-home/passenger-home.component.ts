import { Component, OnInit } from '@angular/core';

import { Router } from '@angular/router';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';  // ✅ Add this

@Component({
  selector: 'app-passenger-home',
  standalone: true,
  imports: [
    CommonModule,  
    RouterModule        // ✅ For routerLink & Router injection
  ],
  templateUrl: './passenger-home.component.html',
  styleUrls: ['./passenger-home.component.css']
})
export class PassengerHomeComponent implements OnInit {
  name: string = '';
  navItems: any[] = [];

  constructor(private router: Router) {}

  ngOnInit(): void {
    const isLoggedIn = typeof window !== 'undefined' && sessionStorage.getItem('LoggedIn');
    if (!isLoggedIn) {
      this.router.navigate(['/']); // ✅ Redirect to login if not logged in
    }

    // You can use HTTP call if needed
    fetch('http://localhost:3000/name')
      .then((res) => res.json())
      .then((data) => {
        this.name = data.nam;
        // console.log(data);
      });

      

       // You can use HTTP call if needed
    fetch('http://localhost:3000/navItems')
      .then((res) => res.json())
      .then((data)=>{
        this.navItems = data;
      });
  }

  logout(): void {
    sessionStorage.clear();
    this.router.navigate(['/']);
  }
}