import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ConfirmationComponent } from './confirmation.component';
import { SharedModule } from '../../shared/shared.module';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

const routes: Routes = [{ path: '', component: ConfirmationComponent }];

@NgModule({
  declarations: [ConfirmationComponent],
  imports: [CommonModule, RouterModule.forChild(routes), SharedModule, ButtonModule, CardModule],
})
export class ConfirmationModule {}
