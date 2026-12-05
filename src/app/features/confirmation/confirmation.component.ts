import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Order } from '../../core/models/order.model';

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.component.html',
  styleUrls: ['./confirmation.component.scss'],
  standalone: false,
})
export class ConfirmationComponent {
  order?: Order;

  constructor(private router: Router) {
    const nav = this.router.getCurrentNavigation();
    this.order = nav?.extras.state?.['order'];
  }

  goHome(): void {
    this.router.navigate(['/']);
  }

  viewMenu(): void {
    this.router.navigate(['/menu']);
  }
}
