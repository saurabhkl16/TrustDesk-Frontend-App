import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Signup } from './features/auth/signup/signup';
import { ForgotPassword } from './features/auth/forgot-password/forgot-password';
import { Dashboard } from './features/dashboard/dashboard';
import { TicketDetails } from './features/tickets/ticket-details/ticket-details';
import { TicketList } from './features/tickets/ticket-list/ticket-list';
import { AiAssistant } from './features/ai-assistant/ai-assistant';
import { KnowledgeBase } from './features/knowledge-base/knowledge-base';
import { Approvals } from './features/approvals/approvals';
import { AuditLogs } from './features/audit-logs/audit-logs';
import { Settings } from './features/settings/settings';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  {
    path: 'forgot-password',
    component: ForgotPassword,
  },
  { path: 'dashboard', component: Dashboard },
  { path: 'tickets', component: TicketList },
  { path: 'ai-assistant', component: AiAssistant },
  { path: 'knowledge-base', component: KnowledgeBase },
  { path: 'approvals', component: Approvals },
  { path: 'audit-logs', component: AuditLogs },
  { path: 'settings', component: Settings },

  { path: 'tickets/:id', component: TicketDetails },
];
