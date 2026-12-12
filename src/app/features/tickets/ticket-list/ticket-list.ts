import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { TicketApi } from '../ticket-api';
import { Ticket } from '../ticket.model';

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './ticket-list.html',
  styleUrl: './ticket-list.scss',
})
export class TicketList implements OnInit {
  tickets: Ticket[] = [];

  searchTerm = '';
  selectedStatus = 'all';

  isLoading = true;
  errorMessage = '';

  constructor(
    private ticketApi: TicketApi,
    private changeDetector: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadTickets();
  }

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
        console.log('3. API Error:', error);

        this.errorMessage = 'Unable to load tickets.';
        this.isLoading = false;
        this.changeDetector.markForCheck();
      },
      complete: () => {
        console.log('4. API request completed');
      },
    });
  }

  get filteredTickets(): Ticket[] {
    const search = this.searchTerm.trim().toLowerCase();

    return this.tickets.filter((ticket) => {
      const matchesSearch =
        ticket.ticketId.toLowerCase().includes(search) ||
        ticket.subject.toLowerCase().includes(search) ||
        ticket.customer.name.toLowerCase().includes(search) ||
        ticket.customer.email.toLowerCase().includes(search);

      const matchesStatus =
        this.selectedStatus === 'all' || ticket.status.toLowerCase() === this.selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }

  get totalTickets(): number {
    return this.tickets.length;
  }

  get openTickets(): number {
    return this.tickets.filter((ticket) => ticket.status.toLowerCase() === 'open').length;
  }

  get escalatedTickets(): number {
    return this.tickets.filter((ticket) => ticket.status.toLowerCase() === 'escalated').length;
  }

  get resolvedTickets(): number {
    return this.tickets.filter((ticket) => ticket.status.toLowerCase() === 'resolved').length;
  }
}
