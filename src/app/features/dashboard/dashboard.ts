import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { TicketApi } from '../tickets/ticket-api';
import { Ticket } from '../tickets/ticket.model';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  activeMenu = 'Dashboard';
  showNotifications = false;
  showProfileMenu = false;

  searchTerm = '';
  selectedDateRange = '30';
  selectedPriority = 'all';
  selectedStatus = 'all';

  tickets: Ticket[] = [];

  isLoading = false;
  errorMessage = '';

  menuItems = [
    { name: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { name: 'Tickets', icon: 'confirmation_number', route: '/tickets' },
    { name: 'AI Assistant', icon: 'smart_toy', route: '/ai-assistant' },
    { name: 'Knowledge Base', icon: 'menu_book', route: '/knowledge-base' },
    { name: 'Approvals', icon: 'verified_user', route: '/approvals' },
    { name: 'Audit Logs', icon: 'history', route: '/audit-logs' },
    { name: 'Settings', icon: 'settings', route: '/settings' },
  ];

  // No notification API is connected yet.
  notifications: any[] = [];

  constructor(
    private ticketApi: TicketApi,
    private changeDetector: ChangeDetectorRef,
    private authService: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadTickets();
  }

  // LOAD TICKETS FROM BACKEND
  loadTickets(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.ticketApi.getAllTickets().subscribe({
      next: (response) => {
        this.tickets = response;
        this.isLoading = false;
        this.changeDetector.markForCheck();
      },
      error: (error) => {
        console.error('Dashboard tickets API failed:', error);

        this.errorMessage = 'Unable to load dashboard data. Please try again.';
        this.isLoading = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  // DASHBOARD STATISTICS
  get stats() {
    const total = this.tickets.length;

    const open = this.tickets.filter((ticket) => ticket.status?.toLowerCase() === 'open').length;

    const resolved = this.tickets.filter(
      (ticket) => ticket.status?.toLowerCase() === 'resolved',
    ).length;

    const escalated = this.tickets.filter(
      (ticket) => ticket.status?.toLowerCase() === 'escalated',
    ).length;

    return [
      {
        title: 'Total Tickets',
        value: total,
        icon: 'confirmation_number',
        color: 'blue',
      },
      {
        title: 'Open Tickets',
        value: open,
        icon: 'schedule',
        color: 'orange',
      },
      {
        title: 'Resolved',
        value: resolved,
        icon: 'check_circle',
        color: 'green',
      },
      {
        title: 'Escalated',
        value: escalated,
        icon: 'warning',
        color: 'red',
      },
    ];
  }

  // RECENT TICKETS
  get recentTickets(): Ticket[] {
    return [...this.tickets]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 4);
  }

  // TOGGLE NOTIFICATIONS
  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
    this.showProfileMenu = false;
  }

  // TOGGLE PROFILE MENU
  toggleProfileMenu(): void {
    this.showProfileMenu = !this.showProfileMenu;
    this.showNotifications = false;
  }

  // CLOSE POPUPS
  closePopups(): void {
    this.showNotifications = false;
    this.showProfileMenu = false;
  }

  // LOGOUT
  logout(): void {
    this.authService.logout();
    this.closePopups();
    this.router.navigate(['/login']);
  }

  // MARK NOTIFICATIONS AS READ
  markAllAsRead(): void {
    this.notifications = this.notifications.map((notification) => ({
      ...notification,
      unread: false,
    }));
  }

  get unreadCount(): number {
    return this.notifications.filter((n) => n.unread).length;
  }

  // FILTER TICKETS
  get filteredTickets(): Ticket[] {
    const search = this.searchTerm.trim().toLowerCase();

    let filtered = this.recentTickets;

    if (search) {
      filtered = filtered.filter(
        (ticket) =>
          ticket.ticketId.toLowerCase().includes(search) ||
          ticket.subject.toLowerCase().includes(search) ||
          ticket.customer.name.toLowerCase().includes(search) ||
          ticket.status.toLowerCase().includes(search),
      );
    }

    if (this.selectedDateRange !== 'all') {
      const days = Number(this.selectedDateRange);
      const currentDate = new Date();
      const startDate = new Date();

      startDate.setDate(currentDate.getDate() - days);

      filtered = filtered.filter((ticket) => {
        const createdAt = new Date(ticket.createdAt);

        return createdAt >= startDate && createdAt <= currentDate;
      });
    }

    if (this.selectedStatus !== 'all') {
      filtered = filtered.filter((ticket) => ticket.status.toLowerCase() === this.selectedStatus);
    }

    return filtered;
  }
}
