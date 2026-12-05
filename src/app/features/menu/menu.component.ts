import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MenuService } from '../../core/services/menu.service';
import { CartService } from '../../core/services/cart.service';
import { Category } from '../../core/models/category.model';
import { MenuItem } from '../../core/models/menu-item.model';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
  standalone: false,
})
export class MenuComponent implements OnInit, OnDestroy {
  categories: Category[] = [];
  menuItems: MenuItem[] = [];
  filteredItems: MenuItem[] = [];
  selectedCategoryId: number | null = null;
  searchQuery = '';
  private destroy$ = new Subject<void>();

  constructor(
    public menuService: MenuService,
    public cartService: CartService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe((params) => {
        const catId = params['category'] ? Number(params['category']) : null;
        this.selectedCategoryId = catId;
        this.applyFilters();
      });

    this.menuService
      .getCategories()
      .pipe(takeUntil(this.destroy$))
      .subscribe((cats: Category[]) => {
        this.categories = cats;
      });

    this.menuService
      .getMenuItems()
      .pipe(takeUntil(this.destroy$))
      .subscribe((items: MenuItem[]) => {
        this.menuItems = items;
        this.applyFilters();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  trackByCategoryId(_: number, category: Category): number {
    return category.id;
  }

  trackByItemId(_: number, item: MenuItem): number {
    return item.id;
  }

  onCategorySelected(categoryId: number | null): void {
    this.selectedCategoryId = categoryId;
    this.applyFilters();
  }

  onSearch(query: string): void {
    this.searchQuery = query;
    this.applyFilters();
  }

  private applyFilters(): void {
    let result = this.menuItems;

    if (this.selectedCategoryId !== null) {
      result = result.filter((i) => i.categoryId === this.selectedCategoryId);
    }

    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q)
      );
    }

    this.filteredItems = result;
  }

  addToCart(item: MenuItem): void {
    this.cartService.addItem({
      itemId: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      quantity: 1,
    });
  }
}
