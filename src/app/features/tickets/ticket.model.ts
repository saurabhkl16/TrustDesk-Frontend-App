
export interface Ticket {
  ticketId: string;
  channel: string;
  subject: string;
  body: string;
  createdAt: string;
  status: string;
  customer: CustomerContext;
  order: OrderContext;
}

export interface CustomerContext {
  customerId: string;
  name: string;
  email: string;
  tier: string;
  country: string;
  verified: boolean;
}

export interface OrderContext {
  orderId: string;
  status: string;
  placedAt: string;
  deliveredAt: string;
  eligibleReturnUntil: string;
  total: number;
  currency: string;
  paymentStatus: string;
  trackingNumber: string;
  items: OrderItem[];
}

export interface OrderItem {
  sku: string;
  name: string;
  quantity: number;
  category: string;
  finalSale: boolean;
}
