import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { HeaderComponent } from './shared/components/header/header.component';
import { ClinicTypeSelectionComponent } from './features/clinic-type/pages/clinic-type-selection/clinic-type-selection.component';
import { PlansComponent } from './features/plans/pages/plans/plans.component';
import { CheckoutComponent } from './features/checkout/pages/checkout/checkout.component';
import { ClinicRegistrationComponent } from './features/registration/pages/clinic-registration/clinic-registration.component';
import { SetPasswordComponent } from './features/registration/pages/set-password/set-password.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    ClinicTypeSelectionComponent,
    PlansComponent,
    CheckoutComponent,
    ClinicRegistrationComponent,
    SetPasswordComponent
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes),
    HttpClientModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
