import { Component, OnInit } from '@angular/core';

interface Feedback {
  orderId: string;
  customerName: string;
  rating: number;
  description: string;
  dateTime: Date;
}

@Component({
  selector: 'app-officer-view-feedback',
  templateUrl: './officer-view-feedback.component.html',
  styleUrls: ['./officer-view-feedback.component.css']
})
export class OfficerViewFeedbackComponent implements OnInit {
  feedbacks: Feedback[] = [];

  ngOnInit() {
    this.loadFeedbacks();
  }

  loadFeedbacks() {
    // Mock data
    this.feedbacks = [
      {
        orderId: 'ORD001',
        customerName: 'Raj Kumar',
        rating: 5,
        description: 'Excellent service! Parcel delivered on time.',
        dateTime: new Date('2026-03-20')
      },
      {
        orderId: 'ORD002',
        customerName: 'Priya Singh',
        rating: 4,
        description: 'Good service, minor delay in pickup.',
        dateTime: new Date('2026-03-22')
      },
      {
        orderId: 'ORD003',
        customerName: 'Amit Patel',
        rating: 5,
        description: 'Perfect packaging and fast delivery!',
        dateTime: new Date('2026-03-23')
      }
    ];
  }

  get averageRating(): string {
    if (!this.feedbacks.length) {
      return '0.0';
    }
    const avg = this.feedbacks.reduce((acc, f) => acc + f.rating, 0) / this.feedbacks.length;
    return avg.toFixed(1);
  }

  get excellentReviews(): number {
    return this.feedbacks.filter(f => f.rating >= 4).length;
  }

  getStarRating(rating: number): string {
    return '⭐'.repeat(rating);
  }
}
