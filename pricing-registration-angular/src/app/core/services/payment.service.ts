import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface CreatePaypalOrderRequest {
  planId: string;
  amount: number;
  currency: string;
}

export interface CapturePaypalOrderRequest {
  orderId: string;
}

export interface PaymentResponse {
  id?: string;
  status?: string;
  orderId?: string;
  approvalUrl?: string;
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private apiUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  /**
   * Create PayPal order via backend
   */
  createOrder(data: CreatePaypalOrderRequest): Observable<PaymentResponse> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<PaymentResponse>(${this.apiUrl}/payments/create-order, data, { headers });
  }

  /**
   * Capture PayPal order after approval
   */
  captureOrder(data: CapturePaypalOrderRequest): Observable<PaymentResponse> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<PaymentResponse>(${this.apiUrl}/payments/capture-order, data, { headers });
  }
}
