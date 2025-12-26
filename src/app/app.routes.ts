import { Routes } from '@angular/router';
import { UserListComponent } from './users/pages/user-list/user-list.component';
import { UserFormComponent } from './users/pages/user-form/user-form.component';

export const routes: Routes = [
  { path: '', component: UserListComponent },
  { path: 'create', component: UserFormComponent },
  { path: 'edit/:id', component: UserFormComponent }
];
