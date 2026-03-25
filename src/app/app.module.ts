import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { CustomerBookingComponent } from './customer/customer-booking.component';
import { CustomerFeedbackComponent } from './customer/customer-feedback.component';
import { OfficerBookingComponent } from './officer/officer-booking.component';
import { OfficerViewFeedbackComponent } from './officer/officer-view-feedback.component';

@NgModule({
  declarations: [
    AppComponent,
    CustomerBookingComponent,
    CustomerFeedbackComponent,
    OfficerBookingComponent,
    OfficerViewFeedbackComponent
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
