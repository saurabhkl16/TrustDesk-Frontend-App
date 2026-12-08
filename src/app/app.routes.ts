import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Signup } from './features/auth/signup/signup';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'signup', component: Signup },
];
