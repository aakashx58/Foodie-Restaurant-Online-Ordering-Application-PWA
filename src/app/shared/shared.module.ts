import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@NgModule({
  declarations: [NavbarComponent, ProductCardComponent],
  imports: [CommonModule, RouterModule, ButtonModule, InputTextModule],
  exports: [NavbarComponent, ProductCardComponent, CommonModule, RouterModule, ButtonModule, InputTextModule],
})
export class SharedModule {}
