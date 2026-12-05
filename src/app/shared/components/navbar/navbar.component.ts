import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { ThemeService } from '../../../core/services/theme.service';
import { CartItem } from '../../../core/models/cart-item.model';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
  standalone: false,
})
export class NavbarComponent {
  cartCount = 0;
  menuOpen = false;
  isDark$ = this.themeService.isDark$;

  constructor(
    private cartService: CartService,
    private themeService: ThemeService,
    private router: Router
  ) {
    this.cartService.cartItems$.subscribe((items: CartItem[]) => {
      this.cartCount = items.reduce((sum: number, i: CartItem) => sum + i.quantity, 0);
    });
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
