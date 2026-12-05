import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Order } from '../models/order.model';
import { CustomerInfo } from '../models/order.model';
import { CartItem } from '../models/cart-item.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private orderSubject = new BehaviorSubject<Order | null>(null);
  order$ = this.orderSubject.asObservable();

  placeOrder(
    customer: CustomerInfo,
    deliveryMethod: 'Delivery' | 'Pickup',
    items: CartItem[],
    subtotal: number,
    total: number
  ): Order {
    const order: Order = {
      id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
      customer,
      deliveryMethod,
      items: [...items],
      subtotal,
      total,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };
    this.orderSubject.next(order);
    return order;
  }

  getCurrentOrder(): Order | null {
    return this.orderSubject.value;
  }

  clearOrder(): void {
    this.orderSubject.next(null);
  }
}
