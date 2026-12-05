import { Component, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Category } from '../../core/models/category.model';
import { MenuService } from '../../core/services/menu.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  standalone: false,
})
export class HomeComponent implements OnDestroy {
  categories: Category[] = [];
  openFaqIndices = new Set<number>();
  private destroy$ = new Subject<void>();

  reviews = [
    {
      name: 'Maya Lin',
      role: 'Verified Order • Delivery',
      rating: 5,
      quote:
        'Arrived piping hot in 22 minutes. The truffle burger and crispy fries tasted straight out of the kitchen!',
    },
    {
      name: 'Daniel Carter',
      role: 'Verified Order • Express Pickup',
      rating: 5,
      quote:
        'Ordering on my phone took 30 seconds and my pickup bag was waiting on the counter when I walked in.',
    },
    {
      name: 'Sofia Patel',
      role: 'Verified Order • Delivery',
      rating: 5,
      quote:
        'Super clean menu, easy to customize quantities, and the wood-fired margherita pizza is unbeatable.',
    },
  ];

  faqs = [
    {
      q: 'How long does delivery or pickup take?',
      a: 'Express pickup orders are typically ready in 15 minutes. Local deliveries arrive within 20–30 minutes depending on your neighborhood.',
    },
    {
      q: 'Is there a delivery fee?',
      a: 'Pickup is always free, and delivery is free on all orders over $25.',
    },
    {
      q: 'Can I modify my cart or switch between Delivery and Pickup?',
      a: 'Yes! You can adjust item quantities anytime in your cart and switch between Delivery and Pickup right at checkout.',
    },
    {
      q: 'Do I need an account to place an order?',
      a: 'No account required. Just pick your dishes, enter your contact details at checkout, and get instant order confirmation.',
    },
  ];

  constructor(
    private menuService: MenuService,
    private router: Router
  ) {
    this.menuService
      .getCategories()
      .pipe(takeUntil(this.destroy$))
      .subscribe((cats) => {
        this.categories = cats;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  trackByCategoryId(_: number, category: Category): number {
    return category.id;
  }

  goToCategory(categoryId: number): void {
    this.router.navigate(['/menu'], { queryParams: { category: categoryId } });
  }

  isFaqOpen(index: number): boolean {
    return this.openFaqIndices.has(index);
  }

  toggleFaq(index: number): void {
    if (this.openFaqIndices.has(index)) {
      this.openFaqIndices.delete(index);
    } else {
      this.openFaqIndices.add(index);
    }
  }
}
