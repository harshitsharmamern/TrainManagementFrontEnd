// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-train-management',
//   imports: [],
//   templateUrl: './train-management.component.html',
//   styleUrl: './train-management.component.css'
// })
// export class TrainManagementComponent {

// }


import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { Router, NavigationEnd, RouterLink, RouterOutlet, RouterModule } from '@angular/router';
import { from, Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { TrainService } from '../services/train.service';
import { Train } from '../models/train.model.component';
import trainsload from '../../assets/train-data.json';
import { NavbarComponent } from '../Navbar/navbar';
@Component({
  selector: 'app-train-management',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterLink, RouterOutlet,RouterModule,NavbarComponent],
  templateUrl: './train-management.component.html',
  styleUrl: './train-management.component.css',
})
export class TrainManagementComponent implements OnInit, OnDestroy {
  search = {
    trainNumber: '',
    origin: '',
    destination: '',
    date: ''
  };

  trains: Train[] = [];
  selectedTrain: Train | null = null;
  isLoading: boolean = false;

  private routerSubscription!: Subscription;
  private trainSubscription!: Subscription;
  private loadingSubscription!: Subscription;

  constructor(
    private trainService: TrainService, 
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    // Subscribe to train data changes
    // this.trainSubscription = this.trainService.trains$.subscribe(trains => {
    //   this.trains = trains;
    // });
    this.trains = trainsload.trains;
    // Subscribe to loading state
    // this.loadingSubscription = this.trainService.isLoading$.subscribe(loading => {
    //   this.isLoading = loading;
    // });

    // // Load train data (will use cached data if available)
    // this.loadTrainData();

    // // Listen for navigation events to handle back navigation
    // this.routerSubscription = this.router.events
    //   .pipe(filter(event => event instanceof NavigationEnd))
    //   .subscribe(event => {
    //     const navigationEnd = event as NavigationEnd;
    //     if (navigationEnd.url === '/train-management') {
    //       // Only reload if we don't have data or if it's been a while
    //       if (this.trains.length === 0) {
    //         this.loadTrainData();
    //       }
    //     }
    //   });
  }

  ngOnDestroy() {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
    if (this.trainSubscription) {
      this.trainSubscription.unsubscribe();
    }
    if (this.loadingSubscription) {
      this.loadingSubscription.unsubscribe();
    }
  }

  loadTrainData(forceRefresh: boolean = false) {
    this.trainService.loadTrainData(forceRefresh).subscribe({
      next: (data) => {
        // Data is automatically handled by the service subscription
        console.log('Train data loaded successfully');
      },
      error: (error) => {
        console.error('Error loading train data:', error);
        // Try to load from localStorage as fallback
        this.loadFromLocalStorageFallback();
      }
    });
  }

  private loadFromLocalStorageFallback() {
    if (!isPlatformBrowser(this.platformId)) return;
    
    try {
      const cachedData = localStorage.getItem('trainData');
      if (cachedData) {
        this.trains = JSON.parse(cachedData);
        console.log('Loaded train data from localStorage fallback');
      }
    } catch (error) {
      console.error('Failed to load from localStorage fallback:', error);
    }
  }

  refreshData() {
    this.loadTrainData(true); // Force refresh
  }

  get filteredTrains() {
    return this.trains.filter(train => {
      const matchesTrainNumber = !this.search.trainNumber || train.trainNumber.includes(this.search.trainNumber);
      const matchesOrigin = !this.search.origin || train.origin.toLowerCase().includes(this.search.origin.toLowerCase());
      const matchesDestination = !this.search.destination || train.destination.toLowerCase().includes(this.search.destination.toLowerCase());
      const matchesDate = !this.search.date || train.date === this.search.date;

      return matchesTrainNumber && matchesOrigin && matchesDestination && matchesDate;
    });
  }

  bookNow(train: Train) {
    this.router.navigate(['/passenger/booktrain/booknow'], {
      state: {
        id: train.id,
        trainNumber: train.trainNumber,
        trainName: train.trainName,
        origin: train.origin,
        destination: train.destination,
        originStation: train.originStation,
        destinationStation: train.destinationStation,
        departureTime: train.departureTime,
        arrivalTime: train.arrivalTime,
        classes: train.classes,
      }
    });
  }

  clearSearch() {
    this.search = {
      trainNumber: '',
      origin: '',
      destination: '',
      date: ''
    };
  }
}
