import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MenuItem } from '../../../core/models/menu-item.model';
import { CartService } from '../../../core/services/cart.service';
import { MenuService } from '../../../core/services/menu.service';

@Component({
  selector: 'app-item-details',
  templateUrl: './item-details.component.html',
  styleUrls: ['./item-details.component.scss'],
  standalone: false,
})
export class ItemDetailsComponent implements OnInit, OnDestroy {
  item?: MenuItem;
  quantity = 1;
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private menuService: MenuService,
    public cartService: CartService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.menuService
      .getMenuItemById(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe((item: MenuItem | undefined) => {
        this.item = item;
        this.quantity = this.cartService.getQuantity(id) || 1;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  goBack(): void {
    this.router.navigate(['/menu']);
  }

  addToCart(): void {
    if (!this.item) return;
    this.cartService.addItem({
      itemId: this.item.id,
      name: this.item.name,
      price: this.item.price,
      image: this.item.image,
      quantity: this.quantity,
    });
    this.router.navigate(['/cart']);
  }

  increaseQty(): void {
    this.quantity += 1;
  }

  decreaseQty(): void {
    if (this.quantity > 1) this.quantity -= 1;
  }

  getQuantityInCart(): number {
    return this.item ? this.cartService.getQuantity(this.item.id) : 0;
  }
}
