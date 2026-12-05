import { Component, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { CartItem } from '../../core/models/cart-item.model';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss'],
  standalone: false,
})
export class CartComponent implements OnDestroy {
  items: CartItem[] = [];
  subtotal = 0;
  deliveryFee = 0;
  total = 0;
  private destroy$ = new Subject<void>();

  constructor(
    private cartService: CartService,
    private router: Router
  ) {
    this.cartService.cartItems$.pipe(takeUntil(this.destroy$)).subscribe((items: CartItem[]) => {
      this.items = items;
      this.subtotal = this.cartService.getSubtotal();
      this.deliveryFee = this.subtotal >= 25 ? 0 : 3.99;
      this.total = this.subtotal + this.deliveryFee;
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  trackByCartItemId(_: number, item: CartItem): number {
    return item.itemId;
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

  browseMenu(): void {
    this.router.navigate(['/menu']);
  }

  proceedToCheckout(): void {
    if (this.items.length === 0) return;
    this.router.navigate(['/checkout']);
  }
}
