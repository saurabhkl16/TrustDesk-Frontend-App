import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { TicketData, Ticket } from '../ticket-data';

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './ticket-list.html',
  styleUrl: './ticket-list.scss',
})
export class TicketList {
  searchTerm = '';
  selectedPriority = 'all';
  selectedStatus = 'all';
  showCreateForm = false;

  // tickets = [
  //   {
  //     id: 'TKT-1001',
  //     subject: 'Damaged product received',
  //     customer: 'John Smith',
  //     email: 'john.smith@example.com',
  //     priority: 'High',
  //     status: 'Open',
  //     category: 'Refund',
  //     createdAt: new Date(Date.now() - 2 * 86400000),
  //   },
  //   {
  //     id: 'TKT-1002',
  //     subject: 'Refund request',
  //     customer: 'Sarah Johnson',
  //     email: 'sarah@example.com',
  //     priority: 'Medium',
  //     status: 'Pending',
  //     category: 'Refund',
  //     createdAt: new Date(Date.now() - 5 * 86400000),
  //   },
  //   {
  //     id: 'TKT-1003',
  //     subject: 'Order not delivered',
  //     customer: 'Michael Brown',
  //     email: 'michael@example.com',
  //     priority: 'High',
  //     status: 'Escalated',
  //     category: 'Shipping',
  //     createdAt: new Date(Date.now() - 15 * 86400000),
  //   },
  //   {
  //     id: 'TKT-1004',
  //     subject: 'Product replacement',
  //     customer: 'Emily Davis',
  //     email: 'emily@example.com',
  //     priority: 'Low',
  //     status: 'Resolved',
  //     category: 'Replacement',
  //     createdAt: new Date(Date.now() - 45 * 86400000),
  //   },
  //   {
  //     id: 'TKT-1005',
  //     subject: 'Payment failed',
  //     customer: 'David Wilson',
  //     email: 'david@example.com',
  //     priority: 'Medium',
  //     status: 'Open',
  //     category: 'Payment',
  //     createdAt: new Date(Date.now() - 3 * 86400000),
  //   },
  //   {
  //     id: 'TKT-1006',
  //     subject: 'Product warranty query',
  //     customer: 'Jessica Taylor',
  //     email: 'jessica@example.com',
  //     priority: 'Low',
  //     status: 'Pending',
  //     category: 'Warranty',
  //     createdAt: new Date(Date.now() - 10 * 86400000),
  //   },
  // ];

  tickets: Ticket[];

  constructor(private ticketData: TicketData) {
    this.tickets = this.ticketData.getTickets();
  }

  newTicket = {
    customer: '',
    email: '',
    subject: '',
    category: 'Refund',
    priority: 'Medium',
    description: '',
  };

  get filteredTickets() {
    const search = this.searchTerm.trim().toLowerCase();

    return this.tickets.filter((ticket) => {
      const matchesSearch =
        ticket.id.toLowerCase().includes(search) ||
        ticket.subject.toLowerCase().includes(search) ||
        ticket.customer.toLowerCase().includes(search) ||
        ticket.category.toLowerCase().includes(search);

      const matchesPriority =
        this.selectedPriority === 'all' || ticket.priority.toLowerCase() === this.selectedPriority;

      const matchesStatus =
        this.selectedStatus === 'all' || ticket.status.toLowerCase() === this.selectedStatus;

      return matchesSearch && matchesPriority && matchesStatus;
    });
  }

  get totalTickets() {
    return this.tickets.length;
  }

  get openTickets() {
    return this.tickets.filter((ticket) => ticket.status === 'Open').length;
  }

  get escalatedTickets() {
    return this.tickets.filter((ticket) => ticket.status === 'Escalated').length;
  }

  get resolvedTickets() {
    return this.tickets.filter((ticket) => ticket.status === 'Resolved').length;
  }

  toggleCreateForm(): void {
    this.showCreateForm = !this.showCreateForm;
  }

  createTicket(): void {
    const ticket: Ticket = {
      id: `TKT-${Date.now().toString().slice(-6)}`,
      subject: this.newTicket.subject,
      customer: this.newTicket.customer,
      email: this.newTicket.email,
      priority: this.newTicket.priority,
      status: 'Open',
      category: this.newTicket.category,
      description: this.newTicket.description,
      createdAt: new Date(),
    };

    this.ticketData.addTicket(ticket);

    this.newTicket = {
      customer: '',
      email: '',
      subject: '',
      category: 'Refund',
      priority: 'Medium',
      description: '',
    };

    this.showCreateForm = false;
  }
}
