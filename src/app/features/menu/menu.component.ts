import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuService } from '../../core/services/menu.service';
import { CartService } from '../../core/services/cart.service';
import { Category } from '../../core/models/category.model';
import { MenuItem } from '../../core/models/menu-item.model';
import { CartItem } from '../../core/models/cart-item.model';
import { Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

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

  private searchSubject = new Subject<string>();
  private searchSubscription!: Subscription;
  private destroy$ = new Subject<void>();

  constructor(
    public menuService: MenuService,
    public cartService: CartService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Debounced search: wait 300ms after user stops typing, ignore duplicate queries
    this.searchSubscription = this.searchSubject
      .pipe(
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe((query) => {
        this.searchQuery = query;
        this.applyFilters();
      });

    // Check for category query param (e.g., from home page category cards)
    this.route.queryParams.subscribe((params) => {
      const catId = params['category'] ? Number(params['category']) : null;
      if (catId !== null) {
        this.selectedCategoryId = catId;
      }
    });

    this.menuService.getCategories().subscribe((cats: Category[]) => {
      this.categories = cats;
    });
    this.menuService.getMenuItems().subscribe((items: MenuItem[]) => {
      this.menuItems = items;
      this.applyFilters();
    });
  }

  ngOnDestroy(): void {
    this.searchSubscription?.unsubscribe();
    this.destroy$.next();
    this.destroy$.complete();
  }

  onCategorySelected(categoryId: number | null): void {
    this.selectedCategoryId = categoryId;
    this.applyFilters();
  }

  onSearch(query: string): void {
    this.searchSubject.next(query);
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
