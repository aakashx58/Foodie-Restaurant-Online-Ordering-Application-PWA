import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { Category } from '../../../../core/models/category.model';

@Component({
  selector: 'app-home-featured-categories',
  templateUrl: './home-featured-categories.component.html',
  styleUrls: ['./home-featured-categories.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class HomeFeaturedCategoriesComponent {
  @Input() categories: Category[] = [];
  @Output() categorySelected = new EventEmitter<number>();

  trackByCategoryId(_: number, category: Category): number {
    return category.id;
  }
}
