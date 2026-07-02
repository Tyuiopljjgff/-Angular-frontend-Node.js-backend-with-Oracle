import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PaymentService } from '../../../../core/services/payment.service';
import { firstValueFrom } from 'rxjs';

interface Plan {
  id: string;
  name: string;
  features: string[];
  priceJOD: number;
  priceUSD: string;
}

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  plan: Plan | null = null;
  loading = false;
  error: string | null = null;
  paypalLoaded = false;

  constructor(
    private router: Router,
    private paymentService: PaymentService
  ) {}

  ngOnInit(): void {
    const stored = localStorage.getItem('selectedPlan');
    if (!stored) {
      this.router.navigate(['/']);
      return;
    }
    this.plan = JSON.parse(stored);
    this.loadPaypalScript();
  }

  loadPaypalScript(): void {
    const script = document.createElement('script');
    script.src = 'https://www.paypal.com/sdk/js?client-id=PAYPAL_CLIENT_ID_FROM_BACKEND&currency=USD';
    script.onload = () => {
      this.paypalLoaded = true;
      this.renderPaypalButtons();
    };
    script.onerror = () => {
      this.error = 'Failed to load PayPal SDK. Please refresh the page.';
    };
    document.body.appendChild(script);
  }

  renderPaypalButtons(): void {
    if (!this.plan || !(window as any).paypal) return;

    (window as any).paypal.Buttons({
      createOrder: async () => {
        if (!this.plan) return '';
        try {
          const response = await firstValueFrom(
            this.paymentService.createOrder({
              planId: this.plan.id,
              amount: parseFloat(this.plan.priceUSD),
              currency: 'USD'
            })
          );
          return response.orderId || '';
        } catch (err: any) {
          this.error = 'Failed to create PayPal order. Please try again.';
          throw err;
        }
      },
      onApprove: async (data: any) => {
        try {
          await firstValueFrom(
            this.paymentService.captureOrder({
              orderId: data.orderID
            })
          );
          this.router.navigate(['/register']);
        } catch (err: any) {
          this.error = 'Payment capture failed. Please contact support.';
        }
      },
      onError: (err: any) => {
        console.error('PayPal error:', err);
        this.error = 'Payment failed. Please try again.';
      }
    }).render('#paypal-button-container');
  }

  get gridColumnsClass(): string {
    return 'md:grid-cols-1';
  }
}
