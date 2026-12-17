import { Component } from '@angular/core';

interface FaqItem {
  question: string;
  answer: string;
  open: boolean;
}

@Component({
  selector: 'app-help-support',
  templateUrl: './help-support.component.html',
  styleUrls: ['./help-support.component.scss']
})
export class HelpSupportComponent {
  faqs: FaqItem[] = [
    {
      question: 'How do I book a Sainik Welfare guest house room?',
      answer: 'Go to Find a Room from the sidebar, choose your preferred branch and room type, select your check-in/check-out dates, and confirm your booking.',
      open: true
    },
    {
      question: 'What documents are required at check-in?',
      answer: 'Please carry your valid Ex-Servicemen / ESM Dependent Identity Card along with a government-issued photo ID (Aadhaar, PAN, or Passport) and your booking ID.',
      open: false
    },
    {
      question: 'How can I cancel an upcoming reservation?',
      answer: 'Open My Reservations from the sidebar, locate your upcoming booking, and click Cancel Booking. Cancellations made 24 hours before check-in are eligible for a full refund.',
      open: false
    },
    {
      question: 'Where can I download my payment receipt or invoice?',
      answer: 'Navigate to Payments & Invoices from the sidebar and click Download or View on any transaction to save your receipt.',
      open: false
    }
  ];

  supportForm = {
    subject: '',
    message: ''
  };

  successMessage = '';
  errorMessage = '';

  toggleFaq(index: number): void {
    this.faqs[index].open = !this.faqs[index].open;
  }

  onSubmit(): void {
    this.successMessage = '';
    this.errorMessage = '';

    if (!this.supportForm.subject.trim() || !this.supportForm.message.trim()) {
      this.errorMessage = 'Please enter both a subject and your message.';
      return;
    }

    this.successMessage = 'Your support request has been submitted. Our helpdesk team will contact you shortly.';
    this.supportForm = { subject: '', message: '' };
  }

  onReset(): void {
    this.supportForm = { subject: '', message: '' };
    this.errorMessage = '';
    this.successMessage = '';
  }
}
