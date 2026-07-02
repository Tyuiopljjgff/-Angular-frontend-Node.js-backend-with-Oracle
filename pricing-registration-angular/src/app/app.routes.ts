import { Routes } from '@angular/router';
import { ClinicTypeSelectionComponent } from './features/clinic-type/pages/clinic-type-selection/clinic-type-selection.component';
import { PlansComponent } from './features/plans/pages/plans/plans.component';
import { CheckoutComponent } from './features/checkout/pages/checkout/checkout.component';
import { ClinicRegistrationComponent } from './features/registration/pages/clinic-registration/clinic-registration.component';
import { SetPasswordComponent } from './features/registration/pages/set-password/set-password.component';

export const routes: Routes = [
  { path: '', component: ClinicTypeSelectionComponent },
  { path: 'plans', component: PlansComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'register', component: ClinicRegistrationComponent },
  { path: 'set-password', component: SetPasswordComponent },
  { path: '**', redirectTo: '' }
];
