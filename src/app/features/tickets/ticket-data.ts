
import { Injectable } from '@angular/core';

export interface Ticket {
  id: string;
  subject: string;
  customer: string;
  email: string;
  priority: string;
  status: string;
  category: string;
  description: string;
  createdAt: Date;
  orderId?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TicketData {

  private tickets: Ticket[] = [
    {
      id: 'TKT-1001',
      subject: 'Damaged product received',
      customer: 'John Smith',
      email: 'john.smith@example.com',
      priority: 'High',
      status: 'Open',
      category: 'Refund',
      description: 'Customer received a damaged BlueBuds Air product and requested a replacement or refund.',
      createdAt: new Date(Date.now() - 2 * 86400000),
      orderId: 'ORD-1001',
    },
    {
      id: 'TKT-1002',
      subject: 'Refund request',
      customer: 'Sarah Johnson',
      email: 'sarah@example.com',
      priority: 'Medium',
      status: 'Pending',
      category: 'Refund',
      description: 'Customer has requested a refund for a recent purchase.',
      createdAt: new Date(Date.now() - 5 * 86400000),
      orderId: 'ORD-1002',
    },
    {
      id: 'TKT-1003',
      subject: 'Order not delivered',
      customer: 'Michael Brown',
      email: 'michael@example.com',
      priority: 'High',
      status: 'Escalated',
      category: 'Shipping',
      description: 'Customer reports that the order has not been delivered.',
      createdAt: new Date(Date.now() - 15 * 86400000),
      orderId: 'ORD-1003',
    },
    {
      id: 'TKT-1004',
      subject: 'Product replacement',
      customer: 'Emily Davis',
      email: 'emily@example.com',
      priority: 'Low',
      status: 'Resolved',
      category: 'Replacement',
      description: 'Customer requested a replacement for the purchased product.',
      createdAt: new Date(Date.now() - 45 * 86400000),
      orderId: 'ORD-1004',
    },
    {
      id: 'TKT-1005',
      subject: 'Payment failed',
      customer: 'David Wilson',
      email: 'david@example.com',
      priority: 'Medium',
      status: 'Open',
      category: 'Payment',
      description: 'Customer experienced a payment failure during checkout.',
      createdAt: new Date(Date.now() - 3 * 86400000),
      orderId: 'ORD-1005',
    },
    {
      id: 'TKT-1006',
      subject: 'Product warranty query',
      customer: 'Jessica Taylor',
      email: 'jessica@example.com',
      priority: 'Low',
      status: 'Pending',
      category: 'Warranty',
      description: 'Customer wants information about product warranty coverage.',
      createdAt: new Date(Date.now() - 10 * 86400000),
      orderId: 'ORD-1006',
    }
  ];

  getTickets(): Ticket[] {
    return this.tickets;
  }

  getTicketById(id: string): Ticket | undefined {
    return this.tickets.find(ticket => ticket.id === id);
  }

  addTicket(ticket: Ticket): void {
    this.tickets.unshift(ticket);
  }
}
