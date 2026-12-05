import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { MenuItem } from '../../../core/models/menu-item.model';
import { CartItem } from '../../../core/models/cart-item.model';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss'],
  standalone: false,
})
export class ProductCardComponent {
  @Input() item!: MenuItem;
  @Input() showAddToCart = true;
  @Output() addToCartEvent = new EventEmitter<MenuItem>();

  constructor(public cartService: CartService, private router: Router) {}

  getQuantity(): number {
    return this.cartService.getQuantity(this.item.id);
  }

  viewDetails(): void {
    this.router.navigate(['/menu', this.item.id]);
  }

  addToCart(event?: Event): void {
    event?.stopPropagation();
    this.addToCartEvent.emit(this.item);
  }

  increase(event?: Event): void {
    event?.stopPropagation();
    this.cartService.addItem({
      itemId: this.item.id,
      name: this.item.name,
      price: this.item.price,
      image: this.item.image,
      quantity: 1,
    });
  }

  decrease(event?: Event): void {
    event?.stopPropagation();
    this.cartService.decreaseQuantity(this.item.id);
  }

  isInCart(): boolean {
    return this.cartService.isInCart(this.item.id);
  }
}
