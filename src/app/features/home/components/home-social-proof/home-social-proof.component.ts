import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-home-social-proof',
  templateUrl: './home-social-proof.component.html',
  styleUrls: ['./home-social-proof.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class HomeSocialProofComponent {
  isReviewsPaused = false;

  reviews = [
    {
      name: 'Maya Lin',
      role: 'Delivery',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop',
      quote: 'Piping hot in 22 mins. Best truffle burger in town!',
    },
    {
      name: 'Daniel Carter',
      role: 'Express Pickup',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop',
      quote: 'Ordered in 30 seconds, ready on the counter when I arrived.',
    },
    {
      name: 'Sofia Patel',
      role: 'Delivery',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop',
      quote: 'Clean menu, easy checkout, and unbeatable margherita pizza.',
    },
    {
      name: 'Liam Nguyen',
      role: 'Delivery',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop',
      quote: 'Free delivery over $25 and the Alfredo arrived steaming hot.',
    },
    {
      name: 'Ava Brooks',
      role: 'Express Pickup',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop',
      quote: 'Super fast search and my lunch was ready in 15 minutes.',
    },
    {
      name: 'Noah Alvarez',
      role: 'Delivery',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop',
      quote: 'Smoothest food ordering app on mobile. Zero clutter!',
    },
  ];
}
