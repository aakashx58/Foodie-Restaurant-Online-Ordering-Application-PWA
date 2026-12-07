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
  private destroy$ = new Subject<void>();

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

  goToCategory(categoryId: number): void {
    this.router.navigate(['/menu'], { queryParams: { category: categoryId } });
  }
}
