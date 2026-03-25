import { Component } from '@angular/core';

interface Feedback {
  bookingId: string;
  rating: number;
  description: string;
}

@Component({
  selector: 'app-customer-feedback',
  templateUrl: './customer-feedback.component.html',
  styleUrls: ['./customer-feedback.component.css']
})
export class CustomerFeedbackComponent {
  bookingId: string = '';
  feedback: Feedback = {
    bookingId: '',
    rating: 5,
    description: ''
  };

  submitFeedback() {
    if (this.bookingId && this.feedback.description.length >= 5) {
      const submittedFeedback: Feedback = { ...this.feedback, bookingId: this.bookingId };
      console.log('Feedback submitted:', submittedFeedback);
      alert('Thank you for your feedback!');
      this.resetForm();
    }
  }

  resetForm() {
    this.bookingId = '';
    this.feedback = { bookingId: '', rating: 5, description: '' };
  }
}
