import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Signup } from './features/auth/signup/signup';
import { ForgotPassword } from './features/auth/forgot-password/forgot-password';
import { Dashboard } from './features/dashboard/dashboard';
import { TicketDetails } from './features/tickets/ticket-details/ticket-details';
import { TicketList } from './features/tickets/ticket-list/ticket-list';
import { AiAssistant } from './features/ai-assistant/ai-assistant';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'signup', component: Signup },
  {
    path: 'forgot-password',
    component: ForgotPassword,
  },
  { path: 'dashboard', component: Dashboard },
  { path: 'tickets', component: TicketList },
  { path: 'ai-assistant', component: AiAssistant },

    // Temporary redirects until pages are created
  { path: 'knowledge-base', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'approvals', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'audit-logs', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'settings', redirectTo: 'dashboard', pathMatch: 'full' },

  { path: 'tickets/:id', component: TicketDetails },
];
