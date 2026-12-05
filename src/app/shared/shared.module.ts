import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { QuantityStepperComponent } from './components/quantity-stepper/quantity-stepper.component';
import { EmptyStateComponent } from './components/empty-state/empty-state.component';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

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
