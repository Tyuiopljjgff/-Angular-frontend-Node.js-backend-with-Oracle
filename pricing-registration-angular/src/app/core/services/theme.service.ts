import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private darkSubject = new BehaviorSubject<boolean>(
    localStorage.getItem('pricingDarkMode') === 'true'
  );
  
  public dark$ = this.darkSubject.asObservable();

  constructor() {
    this.applyTheme(this.darkSubject.value);
  }

  toggle(): void {
    const newValue = !this.darkSubject.value;
    this.darkSubject.next(newValue);
    this.applyTheme(newValue);
  }

  private applyTheme(dark: boolean): void {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('pricingDarkMode', String(dark));
  }

  get isDark(): boolean {
    return this.darkSubject.value;
  }
}
