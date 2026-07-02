import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { RegistrationService } from '../../../../core/services/registration.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-set-password',
  templateUrl: './set-password.component.html',
  styleUrls: ['./set-password.component.css']
})
export class SetPasswordComponent implements OnInit {
  password = '';
  confirm = '';
  token = '';
  message = '';
  error = '';

  readonly MIN_PASSWORD_LENGTH = 8;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private registrationService: RegistrationService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const t = params['token'];
      if (!t) {
        this.message = 'رابط غير صالح';
        return;
      }
      this.token = t;
    });
  }

  async handleSubmit(e: Event): Promise<void> {
    e.preventDefault();
    this.error = '';
    this.message = '';
    
    if (this.password.length < this.MIN_PASSWORD_LENGTH) {
      this.error = Password must be at least  characters.;
      return;
    }
    
    if (this.password !== this.confirm) {
      this.error = 'Passwords do not match.';
      return;
    }
    
    try {
      await firstValueFrom(this.registrationService.setPassword({
        token: this.token,
        password: this.password
      }));
      this.message = 'تم تعيين كلمة المرور بنجاح. يمكنك الآن تسجيل الدخول.';
      setTimeout(() => this.router.navigate(['/']), 3000);
    } catch (err: any) {
      this.message = 'Failed to set password. Please request a new link.';
    }
  }
}
