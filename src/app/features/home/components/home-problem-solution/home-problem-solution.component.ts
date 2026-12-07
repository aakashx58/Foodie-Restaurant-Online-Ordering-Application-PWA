import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-home-problem-solution',
  templateUrl: './home-problem-solution.component.html',
  styleUrls: ['./home-problem-solution.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class HomeProblemSolutionComponent {
  painPoints = [
    { icon: 'pi-phone', title: 'Phone Hold Times', desc: 'Waiting on line' },
    { icon: 'pi-eye-slash', title: 'Surprise Fees', desc: 'Hidden at checkout' },
    { icon: 'pi-clock', title: 'Clunky PDF Menus', desc: 'Hard to browse' },
  ];

  howItWorksSteps = [
    { step: '01', icon: 'pi-search', title: 'Pick Dishes', desc: 'Browse & search' },
    { step: '02', icon: 'pi-shopping-bag', title: 'Review Cart', desc: 'Free delivery $25+' },
    { step: '03', icon: 'pi-check-circle', title: 'Enjoy Hot', desc: 'Delivery or pickup' },
  ];
}
