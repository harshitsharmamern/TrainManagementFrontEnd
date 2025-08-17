// import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { BehaviorSubject, Observable } from 'rxjs';
// import { tap } from 'rxjs/operators';
// import { isPlatformBrowser } from '@angular/common';
// import { Train } from '../models/train.model.component';

// @Injectable({
//   providedIn: 'root'
// })
// export class TrainService {
//   private trainsSubject = new BehaviorSubject<Train[]>([]);
//   public trains$ = this.trainsSubject.asObservable();
  
//   private isLoadingSubject = new BehaviorSubject<boolean>(false);
//   public isLoading$ = this.isLoadingSubject.asObservable();

//   private lastFetchTime: number = 0;
//   private readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes cache

//   constructor(
//     private http: HttpClient,
//     @Inject(PLATFORM_ID) private platformId: Object
//   ) {
//     // Try to load from localStorage on service initialization (only in browser)
//     if (isPlatformBrowser(this.platformId)) {
//       this.loadFromLocalStorage();
//     }
//   }

//   private loadFromLocalStorage(): void {
//     if (!isPlatformBrowser(this.platformId)) return;
    
//     try {
//       const cachedData = localStorage.getItem('trainData');
//       const cachedTime = localStorage.getItem('trainDataTime');
      
//       if (cachedData && cachedTime) {
//         const timestamp = parseInt(cachedTime);
//         if (Date.now() - timestamp < this.CACHE_DURATION) {
//           this.trainsSubject.next(JSON.parse(cachedData));
//           this.lastFetchTime = timestamp;
//         }
//       }
//     } catch (error) {
//       console.warn('Failed to load cached train data:', error);
//     }
//   }

//   private saveToLocalStorage(data: Train[]): void {
//     if (!isPlatformBrowser(this.platformId)) return;
    
//     try {
//       localStorage.setItem('trainData', JSON.stringify(data));
//       localStorage.setItem('trainDataTime', Date.now().toString());
//     } catch (error) {
//       console.warn('Failed to save train data to localStorage:', error);
//     }
//   }

//   loadTrainData(forceRefresh: boolean = false): Observable<Train[]> {
//     const now = Date.now();
    
//     // If we have recent data and not forcing refresh, return cached data
//     if (!forceRefresh && 
//         this.trainsSubject.value.length > 0 && 
//         (now - this.lastFetchTime) < this.CACHE_DURATION) {
//       return this.trains$;
//     }

//     this.isLoadingSubject.next(true);
    
//     return this.http.get<Train[]>('http://localhost:3000/trains').pipe(
//       tap(data => {
//         this.trainsSubject.next(data);
//         this.lastFetchTime = now;
//         this.saveToLocalStorage(data);
//         this.isLoadingSubject.next(false);
//       })
//     );
//   }

//   getTrains(): Train[] {
//     return this.trainsSubject.value;
//   }

//   clearCache(): void {
//     this.trainsSubject.next([]);
//     this.lastFetchTime = 0;
//     if (isPlatformBrowser(this.platformId)) {
//       localStorage.removeItem('trainData');
//       localStorage.removeItem('trainDataTime');
//     }
//   }

//   // Method to manually update trains (useful for real-time updates)
//   updateTrains(trains: Train[]): void {
//     this.trainsSubject.next(trains);
//     this.saveToLocalStorage(trains);
//   }
// } 


import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { isPlatformBrowser } from '@angular/common';
import { Train } from '../models/train.model.component';
import { map } from 'rxjs/operators';

// Define API response types
interface SeatUpdateResponse {
  success: boolean;
  updatedSeats?: number;
  message?: string;
  error?: string;
}

interface TrainClass {
  seatsAvailable: number;
  price: number;
}

@Injectable({
  providedIn: 'root'
})
export class TrainService {

   private api = 'http://localhost:8080';
  private trainsSubject = new BehaviorSubject<Train[]>([]);
  public trains$ = this.trainsSubject.asObservable();
  
  private isLoadingSubject = new BehaviorSubject<boolean>(false);
  public isLoading$ = this.isLoadingSubject.asObservable();

  private lastFetchTime: number = 0;
  private readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes cache

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    // Try to load from localStorage on service initialization (only in browser)
    if (isPlatformBrowser(this.platformId)) {
      this.loadFromLocalStorage();
    }
  }

  addtraindata(train: Train) {
    //http://localhost:8080/trains/add
    return this.http.post<Train>(`${this.api}/trains/add`, train);
  }

  private loadFromLocalStorage(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    
    try {
      const cachedData = localStorage.getItem('trainData');
      const cachedTime = localStorage.getItem('trainDataTime');
      
      if (cachedData && cachedTime) {
        const timestamp = parseInt(cachedTime);
        if (Date.now() - timestamp < this.CACHE_DURATION) {
          this.trainsSubject.next(JSON.parse(cachedData));
          this.lastFetchTime = timestamp;
        }
      }
    } catch (error) {
      console.warn('Failed to load cached train data:', error);
    }
  }

  private saveToLocalStorage(data: Train[]): void {
    if (!isPlatformBrowser(this.platformId)) return;
    
    try {
      localStorage.setItem('trainData', JSON.stringify(data));
      localStorage.setItem('trainDataTime', Date.now().toString());
    } catch (error) {
      console.warn('Failed to save train data to localStorage:', error);
    }
  }

  loadTrainData(forceRefresh: boolean = false): Observable<Train[]> {
    const now = Date.now();
    
    // If we have recent data and not forcing refresh, return cached data
    if (!forceRefresh && 
        this.trainsSubject.value.length > 0 && 
        (now - this.lastFetchTime) < this.CACHE_DURATION) {
      return this.trains$;   
    }

    this.isLoadingSubject.next(true);
    
    return this.http.get<Train[]>('http://localhost:4200/trains').pipe(
      tap(data => {
        this.trainsSubject.next(data);
        this.lastFetchTime = now;
        this.saveToLocalStorage(data);
        this.isLoadingSubject.next(false);
      })
    );
  }

  getTrains(): Train[] {
    return this.trainsSubject.value;
  }

  clearCache(): void {
    this.trainsSubject.next([]);
    this.lastFetchTime = 0;
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('trainData');
      localStorage.removeItem('trainDataTime');
    }
  }

  // Method to force refresh data from server
  forceRefresh(): Observable<Train[]> {
    this.clearCache();
    return this.loadTrainData(true);
  }

  // Method to manually update trains (useful for real-time updates)
  updateTrains(trains: Train[]): void {
    this.trainsSubject.next(trains);
    this.saveToLocalStorage(trains);
  }

  // Method to update seat availability after booking
  updateSeatAvailability(trainId: string, travelClass: string, numberOfSeats: number): Observable<SeatUpdateResponse> {
    const url = `http://localhost:3000/trains/${trainId}/update-seats`;
    const payload = {
      travelClass,
      numberOfSeats
    };
    
    return this.http.post<SeatUpdateResponse>(url, payload).pipe(
      tap(response => {
        if (response.success) {
          // Refresh train data to reflect updated seat counts
          this.loadTrainData(true);
        }
      })
    );
  }

  // Method to validate seat availability before booking
  validateSeatAvailability(trainId: string, travelClass: string, numberOfSeats: number): Observable<boolean> {
    return this.http.get<Train>(`http://localhost:3000/trains/${trainId}`).pipe(
      map(train => {
        const trainClasses = train.classes as { [key: string]: TrainClass };
        const availableSeats = trainClasses[travelClass]?.seatsAvailable || 0;
        return availableSeats >= numberOfSeats;
      })
    );
  }
} 