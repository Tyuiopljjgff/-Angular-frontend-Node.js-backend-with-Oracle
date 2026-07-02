import { Component, OnInit, OnDestroy } from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  template: `
    <div class="flex justify-between items-center p-4">
      <h1 [ngClass]="{'text-white': dark, 'text-black': !dark}" class="text-3xl font-bold">
        CLINOVA
      </h1>
      <button
        (click)="toggleTheme()"
        [ngClass]="{
          'bg-gray-800 text-yellow-400 hover:bg-gray-700': dark,
          'bg-white text-gray-700 hover:bg-gray-100 shadow': !dark
        }"
        class="p-3 rounded-full transition-colors"
        [attr.aria-label]="dark ? 'Switch to light mode' : 'Switch to dark mode'"
      >
        {{ dark ? '☀️' : '🌙' }}
      </button>
    </div>
  `,
  styles: []
})
export class HeaderComponent implements OnInit, OnDestroy {
  dark = false;
  private themeSubscription: Subscription | null = null;

  constructor(private themeService: ThemeService) {}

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

  toggleTheme(): void {
    this.themeService.toggle();
  }
}
