import { Component } from '@angular/core';

@Component({
  selector: 'app-officer-booking',
  templateUrl: './officer-booking.component.html',
  styleUrls: ['./officer-booking.component.css']
})
export class OfficerBookingComponent {
  isRegisteredCustomer: boolean = true;
  selectedCustomerId: string = '';
  customerFetched: boolean = false;

  senderDetails: any = {
    name: 'Automatic Sender',
    address: '44 Officer Lane, Mumbai',
    contact: '9999999999'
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
    subtotal: 0,
    total: 0
  };

  toggleCustomerType(isRegistered: boolean) {
    this.isRegisteredCustomer = isRegistered;
    this.selectedCustomerId = '';
    this.customerFetched = false;
    this.senderDetails = {
      name: isRegistered ? 'Automatic Sender' : 'Walk-in Sender',
      address: isRegistered ? '44 Officer Lane, Mumbai' : '78 Station Road, Pune',
      contact: isRegistered ? '9999999999' : '8888888888'
    };
  }

  fetchCustomerDetails() {
    if (this.selectedCustomerId.trim() === '') {
      alert('Please enter a Customer ID');
      return;
    }
    // Mock API fetch
    this.senderDetails = { name: 'Jane Smith', address: '456 Tech Park, Electronic City', contact: '9998887776' };
    this.customerFetched = true;
  }

  calculateCost() {
    const baseRate = 50;
    const adminFee = 50;
    const weightCharge = 0.02 * (this.booking.weightInGram || 0);

    let deliveryCharge = 30;
    if (this.booking.deliveryType === 'Express') deliveryCharge = 80;
    if (this.booking.deliveryType === 'Same-Day') deliveryCharge = 150;

    let packingCharge = 10;
    if (this.booking.packingPreference === 'Premium') packingCharge = 30;

    const subtotal = baseRate + weightCharge + deliveryCharge + packingCharge + adminFee;
    this.estimatedCost = subtotal * 1.05;
    this.costDetails = {
      baseRate: baseRate + adminFee,
      weightCharge,
      deliveryCharge,
      packingCharge,
      taxPercent: 5,
      subtotal,
      total: this.estimatedCost
    };
  }

  toggleCostDetails() {
    this.showCostDetails = !this.showCostDetails;
  }

  confirmBooking() {
    console.log('Officer booking submitted:', {
      sender: this.senderDetails,
      parcel: this.booking
    });
    alert('Booking confirmed offline. Status: Assigned');
    this.resetForm();
  }

  resetForm() {
    this.selectedCustomerId = '';
    this.customerFetched = false;
    this.senderDetails = {
      name: 'Automatic Sender',
      address: '44 Officer Lane, Mumbai',
      contact: '9999999999'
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
  }
}
