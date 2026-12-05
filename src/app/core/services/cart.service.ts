import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CartItem } from '../models/cart-item.model';

const CART_STORAGE_KEY = 'restaurant_cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartItemsSubject = new BehaviorSubject<CartItem[]>(this.loadFromStorage());
  cartItems$ = this.cartItemsSubject.asObservable();

  private loadFromStorage(): CartItem[] {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(items: CartItem[]): void {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    this.cartItemsSubject.next(items);
  }

  getItems(): CartItem[] {
    return this.cartItemsSubject.value;
  }

  addItem(item: CartItem): void {
    const current = this.getItems();
    const existing = current.find((i) => i.itemId === item.itemId);
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      current.push({ ...item });
    }
    this.saveToStorage(current);
  }

  increaseQuantity(itemId: number): void {
    const current = this.getItems();
    const item = current.find((i) => i.itemId === itemId);
    if (item) {
      item.quantity += 1;
      this.saveToStorage(current);
    }
  }

  decreaseQuantity(itemId: number): void {
    const current = this.getItems();
    const item = current.find((i) => i.itemId === itemId);
    if (item) {
      item.quantity -= 1;
      if (item.quantity <= 0) {
        this.removeItem(itemId);
      } else {
        this.saveToStorage(current);
      }
    }
  }

  removeItem(itemId: number): void {
    const current = this.getItems().filter((i) => i.itemId !== itemId);
    this.saveToStorage(current);
  }

  clear(): void {
    this.saveToStorage([]);
  }

  getSubtotal(): number {
    return this.getItems().reduce((sum, i) => sum + i.price * i.quantity, 0);
  }

  getItemCount(): number {
    return this.getItems().reduce((sum, i) => sum + i.quantity, 0);
  }

  isInCart(itemId: number): boolean {
    return this.getItems().some((i) => i.itemId === itemId);
  }

  getQuantity(itemId: number): number {
    const item = this.getItems().find((i) => i.itemId === itemId);
    return item ? item.quantity : 0;
  }
}
