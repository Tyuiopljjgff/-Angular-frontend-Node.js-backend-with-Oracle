import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface RegisterClinicRequest {
  clinicName: string;
  email: string;
  plan: string;
  clinicType: string;
}

export interface SetPasswordRequest {
  token: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class RegistrationService {
  private apiUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  registerClinic(data: RegisterClinicRequest): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(${this.apiUrl}/auth/register-clinic, data, { headers });
  }

  setPassword(data: SetPasswordRequest): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(${this.apiUrl}/auth/set-password, data, { headers });
  }
}
