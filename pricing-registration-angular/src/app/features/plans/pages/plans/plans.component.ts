import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { ThemeService } from '../../../../core/services/theme.service';
import { Subscription } from 'rxjs';

interface Plan {
  id: string;
  name: string;
  features: string[];
  priceJOD: number;
  priceUSD: string;
}

@Component({
  selector: 'app-plans',
  templateUrl: './plans.component.html',
  styleUrls: ['./plans.component.css']
})
export class PlansComponent implements OnInit, OnDestroy {
  dark = false;
  clinicType: string = 'veterinary';
  plans: Plan[] = [];
  private themeSubscription: Subscription | null = null;

  private veterinaryPlans: Plan[] = [
    {
      id: 'full',
      name: 'كل الميزات',
      features: ['نظام حجوزات المواعيد', 'نظام متجر', 'نظام تبني'],
      priceJOD: 80,
      priceUSD: (80 * 1.41).toFixed(2),
    },
    {
      id: 'basic',
      name: 'حجوزات + تبني',
      features: ['نظام حجوزات المواعيد', 'نظام تبني'],
      priceJOD: 60,
      priceUSD: (60 * 1.41).toFixed(2),
    }
  ];

  private otherPlans: Plan[] = [
    {
      id: 'full',
      name: 'كل الميزات',
      features: ['نظام حجوزات المواعيد', 'نظام متجر', 'نظام تبني'],
      priceJOD: 80,
      priceUSD: (80 * 1.41).toFixed(2),
    },
    {
      id: 'basic',
      name: 'حجوزات فقط',
      features: ['نظام حجوزات المواعيد'],
      priceJOD: 40,
      priceUSD: (40 * 1.41).toFixed(2),
    }
  ];

  constructor(
    private router: Router,
    private themeService: ThemeService
  ) {}

  ngOnInit(): void {
    this.themeSubscription = this.themeService.dark$.subscribe(
      isDark => this.dark = isDark
    );
    this.clinicType = localStorage.getItem('clinicType') || 'veterinary';
    this.plans = this.clinicType === 'veterinary' ? this.veterinaryPlans : this.otherPlans;
  }

  ngOnDestroy(): void {
    if (this.themeSubscription) {
      this.themeSubscription.unsubscribe();
    }
  }

  handleChoose(plan: Plan): void {
    localStorage.setItem('selectedPlan', JSON.stringify(plan));
    this.router.navigate(['/checkout']);
  }

  toggleTheme(): void {
    this.themeService.toggle();
  }
}
