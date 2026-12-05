import { CartItem } from './cart-item.model';

export interface CustomerInfo {
  name: string;
  phone: string;
  email: string;
  address: string;
}

export interface Order {
  id: string;
  customer: CustomerInfo;
  deliveryMethod: 'Delivery' | 'Pickup';
  items: CartItem[];
  subtotal: number;
  total: number;
  status: string;
  createdAt: string;
}
