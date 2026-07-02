import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { ThemeService } from '../../../../core/services/theme.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-clinic-type-selection',
  templateUrl: './clinic-type-selection.component.html',
  styleUrls: ['./clinic-type-selection.component.css']
})
export class ClinicTypeSelectionComponent implements OnInit, OnDestroy {
  dark = false;
  private themeSubscription: Subscription | null = null;

  constructor(
    private router: Router,
    private themeService: ThemeService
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

  handleSelectType(type: string): void {
    localStorage.setItem('clinicType', type);
    this.router.navigate(['/plans']);
  }

  toggleTheme(): void {
    this.themeService.toggle();
  }
}
