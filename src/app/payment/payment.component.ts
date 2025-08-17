// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
// import { Router, RouterLink } from '@angular/router';

// @Component({
//   selector: 'app-payment',
//   standalone: true,
//   imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
//   templateUrl: './payment.component.html',
//   styleUrl: './payment.component.css'
// })
// export class PaymentComponent {
//   paymentForm!: FormGroup;
//   selectedMethod = 'credit';
//   price = 0;

//   constructor(private fb: FormBuilder, private router: Router) {}

//   ngOnInit() {
//     const storedData = localStorage.getItem('bookingDetails');
//     if (storedData) {
//       const booking = JSON.parse(storedData);
//       this.price = booking.totalPrice || booking.price || 0;
//     }

//     this.initializeForm();
//   }

//   initializeForm() {
//     this.paymentForm = this.fb.group({
//       method: ['credit'],
//       cardNumber: ['', []],  // Validators added conditionally
//       expiry: ['', []],
//       cvv: ['', []],
//       upi: ['', []]
//     });

//     this.updateValidators(); // Set initial validators for 'credit'

//     this.paymentForm.get('method')?.valueChanges.subscribe((method) => {
//       this.selectedMethod = method;
//       this.updateValidators();
//     });
//   }

//   updateValidators() {
//     const method = this.selectedMethod;

//     const cardNumber = this.paymentForm.get('cardNumber');
//     const expiry = this.paymentForm.get('expiry');
//     const cvv = this.paymentForm.get('cvv');
//     const upi = this.paymentForm.get('upi');

//     // Reset validators
//     cardNumber?.clearValidators();
//     expiry?.clearValidators();
//     cvv?.clearValidators();
//     upi?.clearValidators();

//     if (method === 'credit' || method === 'debit') {
//       cardNumber?.setValidators([Validators.required, Validators.pattern(/^\d{16}$/)]);
//       expiry?.setValidators([Validators.required, this.validateExpiry]);
//       cvv?.setValidators([Validators.required, Validators.pattern(/^\d{3}$/)]);
//     }

//     if (method === 'upi') {
//       upi?.setValidators([Validators.required, Validators.pattern(/^[6-9]\d{9}@(ybl|okicici|hdfc)$/)]);
//     }

//     cardNumber?.updateValueAndValidity();
//     expiry?.updateValueAndValidity();
//     cvv?.updateValueAndValidity();
//     upi?.updateValueAndValidity();
//   }

//   validateExpiry(control: AbstractControl) {
//     const input = control.value;
//     if (!input) return null;
//     const [mm, yyyy] = input.split('/').map(Number);
//     if (!mm || !yyyy || mm < 1 || mm > 12) return { invalidDate: true };

//     const today = new Date();
//     const expiry = new Date(yyyy, mm - 1, 1);
//     const currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
//     return expiry >= currentMonth ? null : { expired: true };
//   }

//   isCardPayment() {
//     return this.selectedMethod === 'credit' || this.selectedMethod === 'debit';
//   }

//   isUPIPayment() {
//     return this.selectedMethod === 'upi';
//   }

//   onPay() {
//     this.paymentForm.markAllAsTouched();

//     if (!this.paymentForm.valid) {
//       alert('Please fill out valid payment details.');
//       return;
//     }

//     const method = this.paymentForm.get('method')?.value;
//     const storedData = localStorage.getItem('bookingDetails');
//     const bookingData = storedData ? JSON.parse(storedData) : {};

//     bookingData.paymentMethod = method;

//     if (method === 'credit' || method === 'debit') {
//       bookingData.cardDetails = {
//         cardNumber: this.paymentForm.get('cardNumber')?.value,
//         expiry: this.paymentForm.get('expiry')?.value,
//         cvv: this.paymentForm.get('cvv')?.value
//       };
//     }

//     if (method === 'upi') {
//       bookingData.upiDetails = {
//         upiId: this.paymentForm.get('upi')?.value
//       };
//     }

//     bookingData.totalPrice = this.price;
//     localStorage.setItem('bookingDetails', JSON.stringify(bookingData));

//     alert('Payment Successful!');
//     this.router.navigate(['/generate-ticket']);
//   }

//   cancelPayment() {
//     this.router.navigate(['/booking-details']);
//   }
// }


import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { TrainService } from '../services/train.service';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.css'
})
export class PaymentComponent {
  paymentForm!: FormGroup;
  selectedMethod = 'credit';
  price = 0;
  showSuccessPopup = false;
  popupTimer: any;

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private trainService: TrainService
  ) {}

  ngOnInit() {
    const storedData = localStorage.getItem('bookingDetails');
    if (storedData) {
      const booking = JSON.parse(storedData);
      this.price = booking.totalPrice || booking.price || 0;
    }

    this.initializeForm();
  }

  selectMethod(method: string) {
    this.selectedMethod = method;
    this.paymentForm.get('method')?.setValue(method);
    this.updateValidators();
  }

  displaySuccessPopup() {
    this.showSuccessPopup = true;
    
    // Auto-hide popup after 2 seconds
    this.popupTimer = setTimeout(() => {
      this.hideSuccessPopup();
    }, 2000);
  }

  hideSuccessPopup() {
    this.showSuccessPopup = false;
    if (this.popupTimer) {
      clearTimeout(this.popupTimer);
      this.popupTimer = null;
    }
  }

  initializeForm() {
    this.paymentForm = this.fb.group({
      method: ['credit'],
      cardholderName: ['', []],  // Validators added conditionally
      cardNumber: ['', []],  // Validators added conditionally
      expiry: ['', []],
      cvv: ['', []],
      upi: ['', []]
    });

    this.updateValidators(); // Set initial validators for 'credit'

    this.paymentForm.get('method')?.valueChanges.subscribe((method) => {
      this.selectedMethod = method;
      this.updateValidators();
    });
  }

  updateValidators() {
    const method = this.selectedMethod;

    const cardholderName = this.paymentForm.get('cardholderName');
    const cardNumber = this.paymentForm.get('cardNumber');
    const expiry = this.paymentForm.get('expiry');
    const cvv = this.paymentForm.get('cvv');
    const upi = this.paymentForm.get('upi');

    // Reset validators
    cardholderName?.clearValidators();
    cardNumber?.clearValidators();
    expiry?.clearValidators();
    cvv?.clearValidators();
    upi?.clearValidators();

    if (method === 'credit' || method === 'debit') {
      cardholderName?.setValidators([Validators.required, Validators.minLength(2)]);
      cardNumber?.setValidators([Validators.required, Validators.pattern(/^\d{16}$/)]);
      expiry?.setValidators([Validators.required, this.validateExpiry]);
      cvv?.setValidators([Validators.required, Validators.pattern(/^\d{3}$/)]);
    }

    if (method === 'upi') {
      upi?.setValidators([Validators.required, Validators.pattern(/^[6-9]\d{9}@(ybl|okicici|hdfc)$/)]);
    }

    cardholderName?.updateValueAndValidity();
    cardNumber?.updateValueAndValidity();
    expiry?.updateValueAndValidity();
    cvv?.updateValueAndValidity();
    upi?.updateValueAndValidity();
  }

  validateExpiry(control: AbstractControl) {
    const input = control.value;
    if (!input) return null;
    const [mm, yyyy] = input.split('/').map(Number);
    if (!mm || !yyyy || mm < 1 || mm > 12) return { invalidDate: true };

    const today = new Date();
    const expiry = new Date(yyyy, mm - 1, 1);
    const currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    return expiry >= currentMonth ? null : { expired: true };
  }

  isCardPayment() {
    return this.selectedMethod === 'credit' || this.selectedMethod === 'debit';
  }

  isUPIPayment() {
    return this.selectedMethod === 'upi';
  }

  onPay() {
    this.paymentForm.markAllAsTouched();

    if (!this.paymentForm.valid) {
      alert('Please fill out valid payment details.');
      return;
    }

    const method = this.paymentForm.get('method')?.value;
    const storedData = localStorage.getItem('bookingDetails');
    const bookingData = storedData ? JSON.parse(storedData) : {};

    bookingData.paymentMethod = method;

    if (method === 'credit' || method === 'debit') {
      bookingData.cardDetails = {
        cardholderName: this.paymentForm.get('cardholderName')?.value,
        cardNumber: this.paymentForm.get('cardNumber')?.value,
        expiry: this.paymentForm.get('expiry')?.value,
        cvv: this.paymentForm.get('cvv')?.value
      };
    }

    if (method === 'upi') {
      bookingData.upiDetails = {
        upiId: this.paymentForm.get('upi')?.value
      };
    }

    bookingData.totalPrice = this.price;
    localStorage.setItem('bookingDetails', JSON.stringify(bookingData));

    // Update seat availability in the backend
    this.updateSeatAvailability(bookingData);
  }

  private updateSeatAvailability(bookingData: any) {
    const trainId = bookingData.train?.id;
    const travelClass = bookingData.travelClass;
    const numberOfSeats = bookingData.numberOfSeats;

    if (!trainId || !travelClass || !numberOfSeats) {
      console.error('Missing booking data for seat update');
      this.displaySuccessPopup();
      setTimeout(() => {
        this.router.navigate(['/generate-ticket']);
      }, 2500);
      return;
    }

    this.trainService.updateSeatAvailability(trainId, travelClass, numberOfSeats).subscribe({
      next: (response) => {
        console.log('Seat availability updated successfully:', response);
        this.displaySuccessPopup();
        
        // Navigate after a short delay to allow popup to show
        setTimeout(() => {
          this.router.navigate(['/generate-ticket']);
        }, 2500);
      },
      error: (error) => {
        console.error('Failed to update seat availability:', error);
        // Still show success popup even if seat update fails
        this.displaySuccessPopup();
        setTimeout(() => {
          this.router.navigate(['/generate-ticket']);
        }, 2500);
      }
    });
  }

  cancelPayment() {
    this.router.navigate(['/booking-details']);
  }

  ngOnDestroy() {
    if (this.popupTimer) {
      clearTimeout(this.popupTimer);
    }
  }
}
