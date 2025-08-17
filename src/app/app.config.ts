import { provideRouter } from '@angular/router';
import { AdminHomeComponent } from './admin/admin-home/admin-home.component';
import { BookingManagementComponent } from './admin/booking-management/booking-management.component';
import { ReservationManagementComponent } from './admin/reservation-management/reservation-management.component';
import { PassengerManagementComponent } from './admin/passenger-management/passenger-management.component';
import { ReportsComponent } from './admin/reports/reports.component';
import { ProfileComponent } from './admin/profile/profile.component';
import { HomeComponent } from './home/home.component';
import { ComplaintDashboardComponent } from './complaint-dashboard/complaint-dashboard.component';

import { AddTrainComponent } from './addtrain/add-train.component';
import { SearchComponent } from './search/search.component';
import { DetailsComponent } from './details/details.component';
import { PassengerHomeComponent } from './passenger/passenger-home/passenger-home.component';
import { PassengerProfileComponent } from './passenger/passenger-profile/passenger-profile.component';
import { PassengerEditProfileComponent } from './passenger/passenger-edit-profile/passenger-edit-profile.component';
import { CancelReservationComponent } from './cancel-reservation/cancel-reservation.component';
import { StaffComplaintDashboardComponent } from './staff/staff-complaint-dashboard/staff-complaint-dashboard.component';
import { ReservationHistoryComponent } from './reservation-history/reservation-history.component.spec';
import { TrainManagementComponent } from './train-management/train-management.component';
// import { PassengerHomeComponent } from './passenger-home/passenger-home.component';

import { provideHttpClient } from '@angular/common/http';
import { AdminTrainManagementComponent } from './admin-train-management/admin-train-management.component';
import { BookingDetailsComponent } from './booking-details/booking-details.component';
import { PaymentComponent } from './payment/payment.component';
import { GenerateTicketComponent } from './generate-ticket/generate-ticket.component';
import { ComplaintFormComponent } from './passenger/complaint/complaint-form/complaint-form.component';
import { RegisterComponent } from './register/register.component';

export const appConfig = {
  providers: [
     provideHttpClient(),
    provideRouter([
      { path: '', component: HomeComponent },
      { path: 'admin', component: AdminHomeComponent },
      // { path: 'booking/:action', component: BookingManagementComponent },
      { path: 'booking/add', component: AddTrainComponent },
      { path: 'booking/list', component: AdminTrainManagementComponent },
      { path: 'reservations/view', component: ReservationManagementComponent },
      { path: 'passengers/:action', component: PassengerManagementComponent },
      { path: 'reports', component: ComplaintDashboardComponent },
      { path: 'profile/:action', component: ProfileComponent },
      {path: 'booking/search', component:SearchComponent},
      {path:'booking/search/details', component:DetailsComponent},
      { path: 'passenger', component: PassengerHomeComponent },
      {path: 'passenger/profile', component: PassengerProfileComponent},
      { path: 'passenger/edit', component: PassengerEditProfileComponent },
      {path: 'passenger/myreservation', component:ReservationHistoryComponent},
      {path: 'staff', component:StaffComplaintDashboardComponent},
      {path:'passenger/cancel', component:CancelReservationComponent},
      {path:'passenger/booktrain', component:TrainManagementComponent},
      {path:'passenger/booktrain/booknow', component:BookingDetailsComponent },
      {path:'passenger/booktrain/booknow/payments', component:PaymentComponent},
      {path:'generate-ticket', component:GenerateTicketComponent},
      {path:'passenger/complaint', component:ComplaintFormComponent},
      {path: 'passenger-registration', component:RegisterComponent}
     


    ])
   
  ]
};




