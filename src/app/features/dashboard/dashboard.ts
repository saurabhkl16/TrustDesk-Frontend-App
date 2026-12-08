import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { TicketData, Ticket } from '../tickets/ticket-data';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  activeMenu = 'Dashboard';
  showNotifications = false;
  showProfileMenu = false;
  searchTerm = '';
  selectedDateRange = '30';
  selectedPriority = 'all';
  selectedStatus = 'all';

  menuItems = [
    { name: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { name: 'Tickets', icon: 'confirmation_number', route: '/tickets' },
    { name: 'AI Assistant', icon: 'smart_toy', route: '/ai-assistant' },
    { name: 'Knowledge Base', icon: 'menu_book', route: '/knowledge-base' },
    { name: 'Approvals', icon: 'verified_user', route: '/approvals' },
    { name: 'Audit Logs', icon: 'history', route: '/audit-logs' },
    { name: 'Settings', icon: 'settings', route: '/settings' },
  ];

  stats = [
    {
      title: 'Total Tickets',
      value: 248,
      icon: 'confirmation_number',
      color: 'blue',
      change: '+12.5%',
    },
    { title: 'Open Tickets', value: 42, icon: 'schedule', color: 'orange', change: '+5.2%' },
    { title: 'Resolved', value: 186, icon: 'check_circle', color: 'green', change: '+8.4%' },
    { title: 'Escalated', value: 20, icon: 'warning', color: 'red', change: '-2.3%' },
  ];

  // recentTickets = [
  //   {
  //     id: 'TKT-1001',
  //     subject: 'Damaged product received',
  //     customer: 'John Smith',
  //     priority: 'High',
  //     status: 'Open',
  //     createdAt: new Date(Date.now() - 2 * 86400000),
  //   },
  //   {
  //     id: 'TKT-1002',
  //     subject: 'Refund request',
  //     customer: 'Sarah Johnson',
  //     priority: 'Medium',
  //     status: 'Pending',
  //     createdAt: new Date(Date.now() - 5 * 86400000),
  //   },
  //   {
  //     id: 'TKT-1003',
  //     subject: 'Order not delivered',
  //     customer: 'Michael Brown',
  //     priority: 'High',
  //     status: 'Escalated',
  //     createdAt: new Date(Date.now() - 15 * 86400000),
  //   },
  //   {
  //     id: 'TKT-1004',
  //     subject: 'Product replacement',
  //     customer: 'Emily Davis',
  //     priority: 'Low',
  //     status: 'Resolved',
  //     createdAt: new Date(Date.now() - 45 * 86400000),
  //   },
  // ];

  

  notifications = [
    {
      title: 'New ticket received',
      message: 'A new damaged product ticket has been created.',
      time: '5 minutes ago',
      unread: true,
    },
    {
      title: 'Approval required',
      message: 'A refund request is waiting for your approval.',
      time: '20 minutes ago',
      unread: true,
    },
    {
      title: 'Ticket resolved',
      message: 'Ticket TKT-1004 has been resolved.',
      time: '1 hour ago',
      unread: false,
    },
  ];

  constructor(private ticketData: TicketData) {}

  get recentTickets(): Ticket[] {
  return this.ticketData.getTickets().slice(0, 4);
}

  // Toggle notifications popup
  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
    this.showProfileMenu = false;
  }

  // Toggle profile popup
  toggleProfileMenu(): void {
    this.showProfileMenu = !this.showProfileMenu;
    this.showNotifications = false;
  }

  // Close all popups
  closePopups(): void {
    this.showNotifications = false;
    this.showProfileMenu = false;
  }

  // Mark all notifications as read
  markAllAsRead(): void {
    this.notifications = this.notifications.map((notification) => ({
      ...notification,
      unread: false,
    }));
  }

  // Unread notification count
  get unreadCount(): number {
    return this.notifications.filter((n) => n.unread).length;
  }

  get filteredTickets() {
    const search = this.searchTerm.trim().toLowerCase();

    let tickets = this.recentTickets;

    // Search filter
    if (search) {
      tickets = tickets.filter(
        (ticket) =>
          ticket.id.toLowerCase().includes(search) ||
          ticket.subject.toLowerCase().includes(search) ||
          ticket.customer.toLowerCase().includes(search) ||
          ticket.priority.toLowerCase().includes(search) ||
          ticket.status.toLowerCase().includes(search),
      );
    }

    // Date filter
    if (this.selectedDateRange !== 'all') {
      const days = Number(this.selectedDateRange);
      const currentDate = new Date();
      const startDate = new Date();

      startDate.setDate(currentDate.getDate() - days);

      tickets = tickets.filter(
        (ticket) => ticket.createdAt >= startDate && ticket.createdAt <= currentDate,
      );
    }

    // Priority filter
    if (this.selectedPriority !== 'all') {
      tickets = tickets.filter((ticket) => ticket.priority.toLowerCase() === this.selectedPriority);
    }

    // Status filter
    if (this.selectedStatus !== 'all') {
      tickets = tickets.filter((ticket) => ticket.status.toLowerCase() === this.selectedStatus);
    }

    return tickets;
  }
}
