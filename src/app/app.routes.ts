import { Routes } from '@angular/router';
import { UserListComponent } from './features/users/pages/user-list/user-list.component';

export const routes: Routes = [
  { path: 'users', component: UserListComponent },
  { path: '', redirectTo: 'users', pathMatch: 'full' }
];
