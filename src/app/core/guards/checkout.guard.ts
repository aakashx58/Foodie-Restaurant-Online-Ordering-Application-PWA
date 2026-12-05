import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { CartService } from '../services/cart.service';

@Injectable({ providedIn: 'root' })
export class CheckoutGuard implements CanActivate {
  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  canActivate(): boolean {
    const items = this.cartService.getItems();
    if (items && items.length > 0) {
      return true;
    }
    this.router.navigate(['/menu']);
    return false;
  }
}
