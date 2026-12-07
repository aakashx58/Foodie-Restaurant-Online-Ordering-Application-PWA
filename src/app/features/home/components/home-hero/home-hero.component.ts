import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { interval, Subject } from 'rxjs';
import { filter, takeUntil } from 'rxjs/operators';

interface HeroSlide {
  image: string;
  alt: string;
  tag: string;
  title: string;
  price: string;
  categoryId?: number;
}

@Component({
  selector: 'app-home-hero',
  templateUrl: './home-hero.component.html',
  styleUrls: ['./home-hero.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class HomeHeroComponent implements OnInit, OnDestroy {
  slides: HeroSlide[] = [
    {
      image:
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&h=750&fit=crop&q=80',
      alt: 'Freshly plated gourmet dishes from Foodie Kitchen',
      tag: 'Popular Today',
      title: 'Signature Combos',
      price: 'From $8.99',
    },
    {
      image:
        'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&h=750&fit=crop&q=80',
      alt: 'Handcrafted cheeseburger with melted cheddar',
      tag: 'Best Seller',
      title: 'Gourmet Burgers',
      price: 'From $8.49',
      categoryId: 1,
    },
    {
      image:
        'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900&h=750&fit=crop&q=80',
      alt: 'Wood-fired margherita pizza with fresh basil',
      tag: 'Wood-Fired',
      title: 'Artisan Pizzas',
      price: 'From $11.99',
      categoryId: 2,
    },
    {
      image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=900&h=750&fit=crop&q=80',
      alt: 'Freshly prepared creamy pasta dish',
      tag: 'Chef Special',
      title: 'House Pastas',
      price: 'From $11.50',
      categoryId: 3,
    },
  ];

  currentSlide = 0;
  isPaused = false;
  private destroy$ = new Subject<void>();

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    interval(3500)
      .pipe(
        filter(() => !this.isPaused),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        this.currentSlide = (this.currentSlide + 1) % this.slides.length;
        this.cdr.markForCheck();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
  }

  trackByIndex(index: number): number {
    return index;
  }
}
