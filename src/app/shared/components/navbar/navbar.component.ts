import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { CartService } from '../../../core/services/cart.service';
import { ThemeService } from '../../../core/services/theme.service';
import { CartItem } from '../../../core/models/cart-item.model';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class NavbarComponent implements OnDestroy {
  cartCount = 0;
  menuOpen = false;
  isDark$ = this.themeService.isDark$;
  private destroy$ = new Subject<void>();

  constructor(
    private cartService: CartService,
    private themeService: ThemeService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.cartService.cartItems$
      .pipe(takeUntil(this.destroy$))
      .subscribe((items: CartItem[]) => {
        this.cartCount = items.reduce((sum: number, i: CartItem) => sum + i.quantity, 0);
        this.cdr.markForCheck();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  goToHome(): void {
    this.router.navigate(['/']);
    this.menuOpen = false;
  }

  goToMenu(): void {
    this.router.navigate(['/menu']);
    this.menuOpen = false;
  }

  goToCart(): void {
    this.router.navigate(['/cart']);
    this.menuOpen = false;
  }
}
