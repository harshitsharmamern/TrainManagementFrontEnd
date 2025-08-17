import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  saveBookingDetails(bookingData: any): Observable<any> {
    // Save to the API server
    return this.http.post<any>('http://localhost:3004/api/bookings', bookingData);
  }

  getBookingDetails(): Observable<any[]> {
    return this.http.get<any[]>('http://localhost:3004/api/bookings');
  }

  // Method to save booking to localStorage as backup
  saveBookingToLocalStorage(bookingData: any): void {
    if (!isPlatformBrowser(this.platformId)) return;
    
    try {
      // Get existing bookings from localStorage
      const existingBookings = localStorage.getItem('allBookings');
      let allBookings = existingBookings ? JSON.parse(existingBookings) : [];
      
      // Add new booking with timestamp
      const bookingWithTimestamp = {
        ...bookingData,
        bookingDate: new Date().toISOString(),
        id: this.generateBookingId()
      };
      
      allBookings.push(bookingWithTimestamp);
      
      // Save back to localStorage
      localStorage.setItem('allBookings', JSON.stringify(allBookings));
      
      console.log('Booking saved to localStorage:', bookingWithTimestamp);
    } catch (error) {
      console.error('Error saving booking to localStorage:', error);
    }
  }

  private generateBookingId(): string {
    return 'BK' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
  }
} 
