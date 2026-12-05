import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { EmptyStateComponent } from './components/empty-state/empty-state.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { QuantityStepperComponent } from './components/quantity-stepper/quantity-stepper.component';

@NgModule({
  declarations: [
    NavbarComponent,
    ProductCardComponent,
    QuantityStepperComponent,
    EmptyStateComponent,
  ],
  imports: [CommonModule, RouterModule, ButtonModule, InputTextModule],
  exports: [
    NavbarComponent,
    ProductCardComponent,
    QuantityStepperComponent,
    EmptyStateComponent,
    CommonModule,
    RouterModule,
    ButtonModule,
    InputTextModule,
  ],
})
export class SharedModule {}
