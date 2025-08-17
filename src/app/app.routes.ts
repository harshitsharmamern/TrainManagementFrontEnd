import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { TrainManagementComponent } from './train-management/train-management.component';
import { BookingDetailsComponent } from './booking-details/booking-details.component';
// import { TrainManagement } from './train-management/train-management.component';


export const routes: Routes = [
    {
        path:'list',
        component: TrainManagementComponent
    }
    // {path:'passenger/booktrain/booknow', component:BookingDetailsComponent }
];
