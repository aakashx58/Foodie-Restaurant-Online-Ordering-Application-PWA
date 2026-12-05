import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { SharedModule } from '../../shared/shared.module';
import { ConfirmationComponent } from './confirmation.component';

const routes: Routes = [{ path: '', component: ConfirmationComponent }];

@NgModule({
  declarations: [ConfirmationComponent],
  imports: [CommonModule, RouterModule.forChild(routes), SharedModule, ButtonModule, CardModule],
})
export class ConfirmationModule {}
