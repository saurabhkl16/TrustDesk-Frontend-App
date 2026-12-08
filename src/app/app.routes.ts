import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Signup } from './features/auth/signup/signup';
import { ForgotPassword } from './features/auth/forgot-password/forgot-password';
import { Dashboard } from './features/dashboard/dashboard';
import { TicketDetails } from './features/tickets/ticket-details/ticket-details';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'signup', component: Signup },
  {
    path: 'forgot-password',
    component: ForgotPassword,
  },
  { path: 'dashboard', component: Dashboard },

    // Temporary redirects until pages are created
  { path: 'tickets', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'ai-assistant', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'knowledge-base', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'approvals', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'audit-logs', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'settings', redirectTo: 'dashboard', pathMatch: 'full' },

  { path: 'tickets/:id', component: TicketDetails },
];
