import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TicketData, Ticket } from '../ticket-data';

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

  constructor(
    private route: ActivatedRoute,
    private ticketData: TicketData,
  ) {
    this.ticketId = this.route.snapshot.paramMap.get('id') || '';
    this.ticket = this.ticketData.getTicketById(this.ticketId);
  }

  ngOnInit() {
    console.log('tickit details');
  }
}
