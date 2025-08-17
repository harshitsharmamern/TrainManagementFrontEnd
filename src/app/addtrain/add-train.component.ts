import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {TrainService} from '../services/train.service';
import { NavbarComponent } from '../Navbar/navbar';

@Component({
  selector: 'app-add-train',
  standalone: true,
  templateUrl: './add-train.component.html',
  styleUrl: './add-train.component.css',
  imports: [CommonModule, ReactiveFormsModule,NavbarComponent]
})
export class AddTrainComponent {
  trainForm: FormGroup;

  // ✅ Added for cleaner field labels in HTML
  fieldLabels: { [key: string]: string } = {
    id: 'ID',
    trainNumber: 'Train Number',
    trainName: 'Train Name',
    origin: 'Origin',
    destination: 'Destination',
    originStation: 'Origin Station',
    destinationStation: 'Destination Station'
  };

  fields: string[] = [
    'id',
    'trainNumber',
    'trainName',
    'origin',
    'destination',
    'originStation',
    'destinationStation'
  ];

  constructor(private fb: FormBuilder , private trainservice: TrainService) {
    this.trainForm = this.fb.group({
      id: ['', Validators.required],
      trainNumber: ['', Validators.required],
      trainName: ['', Validators.required],
      origin: ['', Validators.required],
      destination: ['', Validators.required],
      originStation: ['', Validators.required],
      destinationStation: ['', Validators.required],
      departureTime: ['', Validators.required],
      arrivalTime: ['', Validators.required],
      date: ['', Validators.required],
      status: ['', Validators.required],
      classes: this.fb.group({
        AC: this.fb.group({
          seatsAvailable: [0, Validators.required],
          price: [0, Validators.required]
        }),
        General: this.fb.group({
          seatsAvailable: [0, Validators.required],
          price: [0, Validators.required]
        }),
        Sleeper: this.fb.group({
          seatsAvailable: [0, Validators.required],
          price: [0, Validators.required]
        })
      }),
      amenities: this.fb.array([
        this.fb.control('', Validators.required)
      ])
    });
  }

  get amenities(): FormArray {
    return this.trainForm.get('amenities') as FormArray;
  }

  addAmenity(): void {
    this.amenities.push(this.fb.control('', Validators.required));
  }

  removeAmenity(index: number): void {
    this.amenities.removeAt(index);
  }

  onSubmit(): void {
    if (this.trainForm.valid) {
      const finalData = {
        trains: [this.trainForm.value]
      };
    
        this.trainservice.addtraindata(finalData.trains[0])
        .subscribe(data => {
          console.log(data);
        })
        console.log('Final Train JSON:', finalData);

      this.trainForm.reset();
      // Post to backend using HttpClient if needed
    } else {
      console.log('Form is invalid');
    }
  }
}
