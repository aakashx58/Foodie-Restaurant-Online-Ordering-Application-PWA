import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Category } from '../models/category.model';
import { MenuItem } from '../models/menu-item.model';

@Injectable({ providedIn: 'root' })
export class MenuService {
  private readonly categoriesUrl = 'assets/data/categories.json';
  private readonly itemsUrl = 'assets/data/menu-items.json';

  constructor(private http: HttpClient) {}

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(this.categoriesUrl);
  }

  getMenuItems(): Observable<MenuItem[]> {
    return this.http.get<MenuItem[]>(this.itemsUrl);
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
