import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { Category } from '../models/category.model';
import { MenuItem } from '../models/menu-item.model';

@Injectable({ providedIn: 'root' })
export class MenuService {
  private readonly categoriesUrl = 'assets/data/categories.json';
  private readonly itemsUrl = 'assets/data/menu-items.json';

  private categories$?: Observable<Category[]>;
  private menuItems$?: Observable<MenuItem[]>;

  constructor(private http: HttpClient) {}

  getCategories(): Observable<Category[]> {
    if (!this.categories$) {
      this.categories$ = this.http
        .get<Category[]>(this.categoriesUrl)
        .pipe(shareReplay(1));
    }
    return this.categories$;
  }

  getMenuItems(): Observable<MenuItem[]> {
    if (!this.menuItems$) {
      this.menuItems$ = this.http
        .get<MenuItem[]>(this.itemsUrl)
        .pipe(shareReplay(1));
    }
    return this.menuItems$;
  }

  getMenuItemsByCategory(categoryId: number): Observable<MenuItem[]> {
    return this.getMenuItems().pipe(
      map((items) => items.filter((item) => item.categoryId === categoryId))
    );
  }

  getMenuItemById(itemId: number): Observable<MenuItem | undefined> {
    return this.getMenuItems().pipe(
      map((items) => items.find((item) => item.id === itemId))
    );
  }

  searchMenuItems(query: string): Observable<MenuItem[]> {
    const q = query.toLowerCase().trim();
    if (!q) {
      return this.getMenuItems();
    }
    return this.getMenuItems().pipe(
      map((items) =>
        items.filter(
          (item) =>
            item.name.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q)
        )
      )
    );
  }
}
