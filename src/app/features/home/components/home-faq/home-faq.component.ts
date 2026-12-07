import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-home-faq',
  templateUrl: './home-faq.component.html',
  styleUrls: ['./home-faq.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class HomeFaqComponent {
  openFaqIndices = new Set<number>();

  faqs = [
    {
      q: 'How fast is delivery or pickup?',
      a: 'Pickup is ready in ~15 mins; delivery arrives in 20–30 mins.',
    },
    {
      q: 'Is delivery free?',
      a: 'Pickup is always free; delivery is free on orders $25+ ($3.99 under $25).',
    },
    {
      q: 'Can I switch between Delivery and Pickup?',
      a: 'Yes, toggle between Delivery and Pickup anytime at checkout.',
    },
    {
      q: 'Do I need an account to order?',
      a: 'No account needed: just add items and check out in seconds.',
    },
  ];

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
