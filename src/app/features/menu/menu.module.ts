import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MenuComponent } from './menu.component';
import { ItemDetailsComponent } from './item-details/item-details.component';
import { SharedModule } from '../../shared/shared.module';
import { HttpClientModule } from '@angular/common/http';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';

const routes: Routes = [
  { path: '', component: MenuComponent },
  { path: ':id', component: ItemDetailsComponent },
];

@NgModule({
  declarations: [MenuComponent, ItemDetailsComponent],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule.forChild(routes),
    SharedModule,
    HttpClientModule,
    InputTextModule,
    DropdownModule,
  ],
})
export class MenuModule {}
