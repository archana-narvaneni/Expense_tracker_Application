import { Routes } from '@angular/router';
import { AuthComponent } from './auth/auth.component';
import { ItemsComponent } from './items/items.component';

export const routes: Routes = [
  { path: '', component: AuthComponent },
  { path: 'items', component: ItemsComponent }
];
