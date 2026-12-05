import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { Router } from '@angular/router';
import { CartItem } from '../../core/models/cart-item.model';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss'],
  standalone: false,
  providers: [MessageService],
})
export class CheckoutComponent {
  checkoutForm: FormGroup;
  items: CartItem[] = [];
  subtotal = 0;
  deliveryFee = 0;
  total = 0;

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router,
    private messageService: MessageService
  ) {
    this.cartService.cartItems$.subscribe((items: CartItem[]) => {
      this.items = items;
      this.subtotal = this.cartService.getSubtotal();
      this.deliveryFee = 0;
      this.total = this.subtotal + this.deliveryFee;
    });

    this.checkoutForm = this.fb.group({
      name: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      address: ['', Validators.required],
      deliveryMethod: ['Delivery', Validators.required],
    });

    this.checkoutForm.get('deliveryMethod')?.valueChanges.subscribe((method: string) => {
      const addressCtrl = this.checkoutForm.get('address');
      if (!addressCtrl) return;
      if (method === 'Delivery') {
        addressCtrl.setValidators([Validators.required]);
      } else {
        addressCtrl.clearValidators();
      }
      addressCtrl.updateValueAndValidity();
    });
  }

  setDeliveryMethod(method: 'Delivery' | 'Pickup'): void {
    this.checkoutForm.patchValue({ deliveryMethod: method });
  }

  onSubmit(): void {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Please fill in all required fields.',
      });
      return;
    }

    if (this.items.length === 0) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Your cart is empty.',
      });
      return;
    }

    const order = this.orderService.placeOrder(
      this.checkoutForm.value as any,
      this.checkoutForm.value.deliveryMethod,
      this.items,
      this.subtotal,
      this.total
    );

    this.cartService.clear();
    this.router.navigate(['/confirmation'], { state: { order } });
  }
}
