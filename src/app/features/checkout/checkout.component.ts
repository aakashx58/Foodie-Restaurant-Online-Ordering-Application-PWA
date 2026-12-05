import { Component, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { CartItem } from '../../core/models/cart-item.model';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss'],
  standalone: false,
  providers: [MessageService],
})
export class CheckoutComponent implements OnDestroy {
  checkoutForm: FormGroup;
  items: CartItem[] = [];
  subtotal = 0;
  deliveryFee = 0;
  total = 0;
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router,
    private messageService: MessageService
  ) {
    this.cartService.cartItems$.pipe(takeUntil(this.destroy$)).subscribe((items: CartItem[]) => {
      this.items = items;
      this.subtotal = this.cartService.getSubtotal();
      const method = this.checkoutForm.get('deliveryMethod')?.value;
      this.deliveryFee = method === 'Pickup' || this.subtotal >= 25 ? 0 : 3.99;
      this.total = this.subtotal + this.deliveryFee;
    });

    this.checkoutForm = this.fb.group({
      name: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern(/^\+?[0-9]{7,15}$/)]],
      email: ['', [Validators.required, Validators.email]],
      address: ['', Validators.required],
      deliveryMethod: ['Delivery', Validators.required],
    });

    this.checkoutForm
      .get('deliveryMethod')
      ?.valueChanges.pipe(takeUntil(this.destroy$))
      .subscribe((method: string) => {
        const addressCtrl = this.checkoutForm.get('address');
        if (!addressCtrl) return;
        if (method === 'Delivery') {
          addressCtrl.setValidators([Validators.required]);
        } else {
          addressCtrl.clearValidators();
        }
        addressCtrl.updateValueAndValidity();

        // Recalculate delivery fee based on method
        this.deliveryFee = method === 'Pickup' || this.subtotal >= 25 ? 0 : 3.99;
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

  setDeliveryMethod(method: 'Delivery' | 'Pickup'): void {
    this.checkoutForm.patchValue({ deliveryMethod: method });
  }

  onPhoneKeyDown(event: KeyboardEvent): void {
    const allowedKeys = [
      'Backspace',
      'Delete',
      'Tab',
      'Escape',
      'Enter',
      'ArrowLeft',
      'ArrowRight',
      'Home',
      'End',
    ];
    if (allowedKeys.includes(event.key) || event.ctrlKey || event.metaKey) {
      return;
    }
    const input = event.target as HTMLInputElement;
    if (event.key === '+' && input.selectionStart === 0 && !input.value.includes('+')) {
      return;
    }
    if (!/^[0-9]$/.test(event.key)) {
      event.preventDefault();
    }
  }

  onPhoneInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const hasLeadingPlus = input.value.startsWith('+');
    const digits = input.value.replace(/\D/g, '');
    const cleaned = (hasLeadingPlus ? '+' : '') + digits;
    if (cleaned !== input.value) {
      input.value = cleaned;
    }
    this.checkoutForm.get('phone')?.setValue(cleaned, { emitEvent: false });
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
