import { Component } from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { CartItem } from '../../core/models/cart-item.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss'],
  standalone: false,
})
export class CartComponent {
  items: CartItem[] = [];
  subtotal = 0;

  constructor(private cartService: CartService, private router: Router) {
    this.cartService.cartItems$.subscribe((items: CartItem[]) => {
      this.items = items;
      this.subtotal = this.cartService.getSubtotal();
    });
  }

  increase(item: CartItem): void {
    this.cartService.increaseQuantity(item.itemId);
  }

  decrease(item: CartItem): void {
    this.cartService.decreaseQuantity(item.itemId);
  }

  remove(item: CartItem): void {
    this.cartService.removeItem(item.itemId);
  }

  getLineTotal(item: CartItem): number {
    return item.price * item.quantity;
  }

  proceedToCheckout(): void {
    if (this.items.length === 0) return;
    this.router.navigate(['/checkout']);
  }
}
