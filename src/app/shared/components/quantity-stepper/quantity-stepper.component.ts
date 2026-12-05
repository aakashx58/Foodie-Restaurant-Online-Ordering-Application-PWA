import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-quantity-stepper',
  templateUrl: './quantity-stepper.component.html',
  styleUrls: ['./quantity-stepper.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class QuantityStepperComponent {
  @Input() quantity = 1;
  @Input() min = 0;
  @Input() size: 'sm' | 'lg' = 'sm';
  @Output() increment = new EventEmitter<void>();
  @Output() decrement = new EventEmitter<void>();
}
