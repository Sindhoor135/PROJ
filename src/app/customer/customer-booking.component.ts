import { Component } from '@angular/core';

@Component({
  selector: 'app-customer-booking',
  templateUrl: './customer-booking.component.html',
  styleUrls: ['./customer-booking.component.css']
})
export class CustomerBookingComponent {
  sender: any = {
    name: 'Rahul Sharma',
    mobile: '9876543210',
    address: '101 Ganesh Nagar, Pune'
  };

  booking: any = {
    receiverName: '',
    receiverMobile: '',
    receiverAddress: '',
    receiverPin: '',
    weightInGram: 0,
    contents: '',
    deliveryType: 'Standard',
    packingPreference: 'Basic',
    pickupTime: '',
    dropoffTime: ''
  };

  estimatedCost: number = 0;
  showCostDetails = false;
  costDetails: any = {
    baseRate: 50,
    weightCharge: 0,
    deliveryCharge: 30,
    packingCharge: 10,
    taxPercent: 5,
    total: 0
  };

  calculateCost() {
    const baseRate = 50;
    const weightCharge = 0.02 * (this.booking.weightInGram || 0);

    let deliveryCharge = 30;
    if (this.booking.deliveryType === 'Express') deliveryCharge = 80;
    if (this.booking.deliveryType === 'Same-Day') deliveryCharge = 150;

    let packingCharge = 10;
    if (this.booking.packingPreference === 'Premium') packingCharge = 30;

    const subtotal = baseRate + weightCharge + deliveryCharge + packingCharge;
    const total = subtotal * 1.05;
    this.estimatedCost = total;
    this.costDetails = {
      baseRate,
      weightCharge,
      deliveryCharge,
      packingCharge,
      taxPercent: 5,
      subtotal,
      total
    };
  }

  toggleCostDetails() {
    this.showCostDetails = !this.showCostDetails;
  }

  onSubmit() {
    console.log('Customer booking submitted:', {
      sender: this.sender,
      parcel: this.booking
    });
    alert('Booking submitted successfully! Track your parcel with the booking ID.');
    this.resetForm();
  }

  resetForm() {
    this.sender = {
      name: 'Rahul Sharma',
      mobile: '9876543210',
      address: '101 Ganesh Nagar, Pune'
    };
    this.booking = {
      receiverName: '',
      receiverMobile: '',
      receiverAddress: '',
      receiverPin: '',
      weightInGram: 0,
      contents: '',
      deliveryType: 'Standard',
      packingPreference: 'Basic',
      pickupTime: '',
      dropoffTime: ''
    };
    this.estimatedCost = 0;
    this.showCostDetails = false;
  }
}
