import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { SharedModule } from '../../shared/shared.module';
import { HomeCtaComponent } from './components/home-cta/home-cta.component';
import { HomeFaqComponent } from './components/home-faq/home-faq.component';
import { HomeFeaturedCategoriesComponent } from './components/home-featured-categories/home-featured-categories.component';
import { HomeHeroComponent } from './components/home-hero/home-hero.component';
import { HomeProblemSolutionComponent } from './components/home-problem-solution/home-problem-solution.component';
import { HomeSocialProofComponent } from './components/home-social-proof/home-social-proof.component';
import { HomeComponent } from './home.component';

const routes: Routes = [{ path: '', component: HomeComponent }];

@NgModule({
  declarations: [
    HomeComponent,
    HomeHeroComponent,
    HomeFeaturedCategoriesComponent,
    HomeProblemSolutionComponent,
    HomeSocialProofComponent,
    HomeFaqComponent,
    HomeCtaComponent,
  ],
  imports: [CommonModule, RouterModule.forChild(routes), SharedModule, ButtonModule, CardModule],
})
export class HomeModule {}
