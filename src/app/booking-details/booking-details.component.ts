// // import { Component } from '@angular/core';

// // @Component({
// //   selector: 'app-booking-details',
// //   imports: [],
// //   templateUrl: './booking-details.component.html',
// //   styleUrl: './booking-details.component.css'
// // })
// // export class BookingDetailsComponent {

// // }


// import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
// import { FormBuilder, FormGroup, FormArray, Validators, AbstractControl } from '@angular/forms';
// import { Router, ActivatedRoute } from '@angular/router';
// import { CommonModule, isPlatformBrowser } from '@angular/common';
// import { ReactiveFormsModule, FormsModule } from '@angular/forms';
// import { Train } from '../models/train.model.component';

// @Component({
//   selector: 'app-booking-details',
//   standalone: true,
//   templateUrl: './booking-details.component.html',
//   styleUrls: ['./booking-details.component.css'],
//   imports: [
//     CommonModule,
//     ReactiveFormsModule,
//     FormsModule,
//   ],
// })
// export class BookingDetailsComponent implements OnInit {
//   bookingForm!: FormGroup;
//   passengers!: FormArray;
//   seatNumbers: string[] = [];
//   trainInfo: any = {};
//   classPrices: any = {};
//   bookingConfirmed = false;
//   totalPrice: number = 0;

//   constructor(
//     private fb: FormBuilder,
//     private router: Router,
//     private route: ActivatedRoute,
//     @Inject(PLATFORM_ID) private platformId: Object
//   ) {}

//   ngOnInit(): void {
//     // Only access history.state in browser environment
//     if (isPlatformBrowser(this.platformId)) {
//       const trainState = history.state; 
//       this.trainInfo = trainState;
//       this.classPrices = trainState.classes || {}; // ✅ extracting class price data
//     }

//     this.bookingForm = this.fb.group({
//       travelClass: ['', Validators.required],
//       travelDate: ['', [Validators.required, this.dateValidator]],
//       numberOfSeats: [
//         '',
//         [Validators.required, Validators.min(1), Validators.max(this.getMaxAvailableSeats())],
//       ],
//       passengers: this.fb.array([]),
//     });

//     this.passengers = this.bookingForm.get('passengers') as FormArray;

//     this.bookingForm.get('numberOfSeats')?.valueChanges.subscribe((count: number) => {
//       this.updatePassengerFields(count);
//       this.calculateTotalPrice();
//     });

//     this.bookingForm.get('travelClass')?.valueChanges.subscribe(() => {
//       this.calculateTotalPrice();
//     });
//   }

//   getMaxAvailableSeats(): number {
//     const maxAC = this.classPrices?.AC?.seatsAvailable || 0;
//     const maxSleeper = this.classPrices?.Sleeper?.seatsAvailable || 0;
//     const maxGeneral = this.classPrices?.General?.seatsAvailable || 0;
//     return Math.max(maxAC, maxSleeper, maxGeneral); // Use max as a safe cap
//   }

//   updatePassengerFields(count: number) {
//     this.passengers.clear();
//     for (let i = 0; i < count; i++) {
//       this.passengers.push(
//         this.fb.group({
//           firstName: ['', Validators.required],
//           middleName: [''],
//           lastName: ['', Validators.required],
//           age: ['', [Validators.required, Validators.min(1)]],
//           gender: ['', Validators.required],
//           idType: ['', Validators.required],
//           idNumber: ['', Validators.required],
//         })
//       );
//     }
//   }

//   dateValidator(control: AbstractControl): { [key: string]: boolean } | null {
//     const date = new Date(control.value);
//     const today = new Date();
//     const maxDate = new Date();
//     maxDate.setMonth(today.getMonth() + 3);

//     if (date < today) return { pastDate: true };
//     if (date > maxDate) return { futureDate: true };
//     return null;
//   }

//   validateIdNumber(index: number) {
//     const passenger = this.passengers.at(index);
//     const idType = passenger.get('idType')?.value;
//     const idNumber = passenger.get('idNumber')?.value;

//     let isValid = true;

//     if (idType === 'Aadhar') {
//       isValid = /^\d{12}$/.test(idNumber);
//     } else if (idType === 'PAN') {
//       isValid = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(idNumber);
//     }

//     if (!isValid) {
//       passenger.get('idNumber')?.setErrors({ invalid: true });
//     } else {
//       passenger.get('idNumber')?.setErrors(null);
//     }
//   }

//   calculateTotalPrice() {
//     const count = this.bookingForm.get('numberOfSeats')?.value || 0;
//     const travelClass = this.bookingForm.get('travelClass')?.value;

//     const pricePerSeat = this.classPrices?.[travelClass]?.price || 0;
//     this.totalPrice = count * pricePerSeat;
//   }

//   allocateSeats() {
//     if (this.bookingForm.invalid) return;

//     const travelClass = this.bookingForm.get('travelClass')?.value;
//     const numberOfSeats = this.bookingForm.get('numberOfSeats')?.value;

//     this.seatNumbers = [];
//     let prefix = '';

//     switch (travelClass) {
//       case 'AC':
//         prefix = 'A';
//         break;
//       case 'Sleeper':
//         prefix = 'S';
//         break;
//       case 'General':
//         prefix = '2S';
//         break;
//     }

//     for (let i = 1; i <= numberOfSeats; i++) {
//       this.seatNumbers.push(`${prefix}${i}`);
//     }

//     this.bookingConfirmed = true;

//     const bookingDetails = {
//       train: this.trainInfo,
//       travelClass,
//       travelDate: this.bookingForm.get('travelDate')?.value,
//       numberOfSeats,
//       seatNumbers: this.seatNumbers,
//       passengers: this.passengers.value,
//       totalPrice: this.totalPrice
//     };

//     if (isPlatformBrowser(this.platformId)) {
//       localStorage.setItem('bookingDetails', JSON.stringify(bookingDetails));
//     }
//   }

//   bookTickets() {
//     if (!this.bookingConfirmed || this.bookingForm.invalid) return;
//     this.router.navigate(['/passenger/booktrain/booknow/payments']); // payment.ts will pick from localStorage
//   }

//   cancel() {
//     this.bookingForm.reset();
//     this.passengers.clear();
//     this.seatNumbers = [];
//     this.bookingConfirmed = false;
//     this.totalPrice = 0;
//   }

//   back() {
//     // Navigate back to train management with preserved state
//     this.router.navigate(['/passenger/booktrain'], {
//       replaceUrl: false // This ensures the train-management component is not recreated
//     });
//   }
// }


import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, AbstractControl } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { TrainService } from '../services/train.service';

@Component({
  selector: 'app-booking-details',
  standalone: true,
  templateUrl: './booking-details.component.html',
  styleUrls: ['./booking-details.component.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
  ],
})
export class BookingDetailsComponent implements OnInit {
  bookingForm!: FormGroup;
  passengers!: FormArray;
  seatNumbers: string[] = [];
  trainInfo: any = {};
  classPrices: any = {};
  bookingConfirmed = false;
  totalPrice: number = 0;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    @Inject(PLATFORM_ID) private platformId: Object,
    private trainService: TrainService
  ) {}

  ngOnInit(): void {
    // Only access history.state in browser environment
    if (isPlatformBrowser(this.platformId)) {
      const trainState = history.state;
      this.trainInfo = trainState;
      this.classPrices = trainState.classes || {}; // ✅ extracting class price data
    }

    this.bookingForm = this.fb.group({
      travelClass: ['', Validators.required],
      travelDate: ['', [Validators.required, this.dateValidator]],
      numberOfSeats: [
        '',
        [Validators.required, Validators.min(1), Validators.max(this.getMaxAvailableSeats())],
      ],
      passengers: this.fb.array([]),
    });

    this.passengers = this.bookingForm.get('passengers') as FormArray;

    this.bookingForm.get('numberOfSeats')?.valueChanges.subscribe((count: number) => {
      this.updatePassengerFields(count);
      this.calculateTotalPrice();
    });

    this.bookingForm.get('travelClass')?.valueChanges.subscribe(() => {
      this.calculateTotalPrice();
    });
  }

  getMaxAvailableSeats(): number {
    const maxAC = this.classPrices?.AC?.seatsAvailable || 0;
    const maxSleeper = this.classPrices?.Sleeper?.seatsAvailable || 0;
    const maxGeneral = this.classPrices?.General?.seatsAvailable || 0;
    return Math.max(maxAC, maxSleeper, maxGeneral); // Use max as a safe cap
  }

  updatePassengerFields(count: number) {
    this.passengers.clear();
    for (let i = 0; i < count; i++) {
      this.passengers.push(
        this.fb.group({
          firstName: ['', Validators.required],
          middleName: [''],
          lastName: ['', Validators.required],
          age: ['', [Validators.required, Validators.min(1)]],
          gender: ['', Validators.required],
          idType: ['', Validators.required],
          idNumber: ['', Validators.required],
        })
      );
    }
  }

  dateValidator(control: AbstractControl): { [key: string]: boolean } | null {
    const date = new Date(control.value);
    const today = new Date();
    const maxDate = new Date();
    maxDate.setMonth(today.getMonth() + 3);

    if (date < today) return { pastDate: true };
    if (date > maxDate) return { futureDate: true };
    return null;
  }

  validateIdNumber(index: number) {
    const passenger = this.passengers.at(index);
    const idType = passenger.get('idType')?.value;
    const idNumber = passenger.get('idNumber')?.value;

    let isValid = true;

    if (idType === 'Aadhar') {
      isValid = /^\d{12}$/.test(idNumber);
    } else if (idType === 'PAN') {
      isValid = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(idNumber);
    }

    if (!isValid) {
      passenger.get('idNumber')?.setErrors({ invalid: true });
    } else {
      passenger.get('idNumber')?.setErrors(null);
    }
  }

  calculateTotalPrice() {
    const count = this.bookingForm.get('numberOfSeats')?.value || 0;
    const travelClass = this.bookingForm.get('travelClass')?.value;

    const pricePerSeat = this.classPrices?.[travelClass]?.price || 0;
    this.totalPrice = count * pricePerSeat;
  }

  allocateSeats() {
    if (this.bookingForm.invalid) return;

    const travelClass = this.bookingForm.get('travelClass')?.value;
    const numberOfSeats = this.bookingForm.get('numberOfSeats')?.value;

    // Validate seat availability before proceeding
    this.validateSeatAvailability(travelClass, numberOfSeats);
  }

  private validateSeatAvailability(travelClass: string, numberOfSeats: number) {
    const trainId = this.trainInfo.id;
    
    this.trainService.validateSeatAvailability(trainId, travelClass, numberOfSeats).subscribe({
      next: (isAvailable) => {
        if (isAvailable) {
          this.confirmBooking(travelClass, numberOfSeats);
        } else {
          alert(`Sorry, only ${this.classPrices[travelClass]?.seatsAvailable} seats are available in ${travelClass} class.`);
        }
      },
      error: (error) => {
        console.error('Error validating seat availability:', error);
        alert('Error checking seat availability. Please try again.');
      }
    });
  }

  private confirmBooking(travelClass: string, numberOfSeats: number) {
    this.seatNumbers = [];
    let prefix = '';

    switch (travelClass) {
      case 'AC':
        prefix = 'A';
        break;
      case 'Sleeper':
        prefix = 'S';
        break;
      case 'General':
        prefix = '2S';
        break;
    }

    for (let i = 1; i <= numberOfSeats; i++) {
      this.seatNumbers.push(`${prefix}${i}`);
    }

    this.bookingConfirmed = true;

    const bookingDetails = {
      train: this.trainInfo,
      travelClass,
      travelDate: this.bookingForm.get('travelDate')?.value,
      numberOfSeats,
      seatNumbers: this.seatNumbers,
      passengers: this.passengers.value,
      totalPrice: this.totalPrice
    };

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('bookingDetails', JSON.stringify(bookingDetails));
    }
  }

  bookTickets() {
    if (!this.bookingConfirmed || this.bookingForm.invalid) return;
    this.router.navigate(['/passenger/booktrain/booknow/payments']); // payment.ts will pick from localStorage
  }

  cancel() {
    this.bookingForm.reset();
    this.passengers.clear();
    this.seatNumbers = [];
    this.bookingConfirmed = false;
    this.totalPrice = 0;
  }

  back() {
    // Navigate back to train management with preserved state
    this.router.navigate(['/passenger/booktrain'], {
      replaceUrl: false // This ensures the train-management component is not recreated
    });
  }
}
