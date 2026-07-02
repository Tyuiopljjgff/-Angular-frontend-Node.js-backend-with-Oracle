import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { ThemeService } from '../../../../core/services/theme.service';
import { RegistrationService } from '../../../../core/services/registration.service';
import { Subscription, firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-clinic-registration',
  templateUrl: './clinic-registration.component.html',
  styleUrls: ['./clinic-registration.component.css']
})
export class ClinicRegistrationComponent implements OnInit, OnDestroy {
  dark = false;
  clinicName = '';
  email = '';
  loading = false;
  message = '';
  error = '';
  focusedField: string | null = null;
  
  private themeSubscription: Subscription | null = null;

  readonly MAX_CLINIC_NAME_LENGTH = 100;
  readonly MAX_EMAIL_LENGTH = 254;

  constructor(
    private router: Router,
    private themeService: ThemeService,
    private registrationService: RegistrationService
  ) {}

  ngOnInit(): void {
    this.themeSubscription = this.themeService.dark$.subscribe(
      isDark => this.dark = isDark
    );
  }

  ngOnDestroy(): void {
    if (this.themeSubscription) {
      this.themeSubscription.unsubscribe();
    }
  }

  isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  toggleTheme(): void {
    this.themeService.toggle();
  }

  setFocus(field: string): void {
    this.focusedField = field;
  }

  clearFocus(): void {
    this.focusedField = null;
  }

  getInputStyle(fieldName: string): { [key: string]: string } {
    const borderColor = this.error 
      ? '#EF4444' 
      : this.focusedField === fieldName 
        ? '#FA5990' 
        : '#000000';
    
    return {
      'width': '100%',
      'padding': '10px',
      'border-radius': '8px',
      'border': 2px solid ,
      'outline': 'none',
      'transition': 'border-color 0.3s ease',
      'font-size': '16px',
      'background-color': this.dark ? '#1f2937' : '#fff',
      'color': this.dark ? '#fff' : '#000'
    };
  }

  async handleSubmit(e: Event): Promise<void> {
    e.preventDefault();
    this.error = '';
    this.message = '';
    
    const trimmedEmail = this.email.toLowerCase().trim();
    const trimmedName = this.clinicName.trim();
    
    if (!trimmedName || trimmedName.length > this.MAX_CLINIC_NAME_LENGTH) {
      this.error = 'Please enter a valid clinic name (max 100 characters).';
      return;
    }
    
    if (!this.isValidEmail(trimmedEmail)) {
      this.error = 'Please enter a valid email address.';
      return;
    }
    
    const plan = JSON.parse(localStorage.getItem('selectedPlan') || '{}');
    const clinicType = localStorage.getItem('clinicType') || 'veterinary';
    this.loading = true;
    
    try {
      await firstValueFrom(this.registrationService.registerClinic({
        clinicName: trimmedName,
        email: trimmedEmail,
        plan: plan.id,
        clinicType: clinicType
      }));
      
      this.message = 'تم إرسال رابط تفعيل إلى بريدك الإلكتروني. يرجى التحقق من بريدك لإعداد كلمة المرور.';
      localStorage.removeItem('selectedPlan');
      localStorage.removeItem('clinicType');
    } catch (err: any) {
      this.message = 'An error occurred. Please try again later.';
    } finally {
      this.loading = false;
    }
  }
}
