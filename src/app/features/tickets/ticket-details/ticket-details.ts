import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TicketApi } from '../ticket-api';
import { Ticket } from '../ticket.model';

@Component({
  selector: 'app-ticket-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './ticket-details.html',
  styleUrl: './ticket-details.scss',
})
export class TicketDetails {
  ticketId = '';
  ticket: Ticket | undefined;
  isLoading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private ticketApi: TicketApi,
    private changeDetector: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.ticketId = this.route.snapshot.paramMap.get('id') || '';

    if (!this.ticketId) {
      this.errorMessage = 'Ticket ID is missing.';
      return;
    }

    this.loadTicket();
  }

   loadTicket(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.ticketApi.getTicketById(this.ticketId).subscribe({
      next: (response) => {
        console.log("res",response);
        this.ticket = response;
        this.isLoading = false;
        console.log("load stop");
        this.changeDetector.markForCheck();
      },
      error: (error) => {
        console.error('Failed to load ticket details:', error);
        this.errorMessage = 'Unable to load ticket details. Please try again.';
        this.isLoading = false;
        this.changeDetector.markForCheck();
      },
    });
  }
}
