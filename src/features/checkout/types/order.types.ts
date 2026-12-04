export type CheckoutSessionStatus = "paid" | "pending" | "failed";

export interface ICheckoutPayload {
  worksheetIds: string[];
}

// The hosted Stripe Checkout page to send the browser to.
export interface ICheckoutResponse {
  url: string;
}

export interface IOrderItem {
  id: string;
  worksheetId: string;
  title: string;
  price: number;
}

export interface IVerifiedCheckoutSession {
  sessionId: string;
  status: CheckoutSessionStatus;
  email?: string;
  total: number;
  items: IOrderItem[];
}

// A short-lived signed link to the purchased PDF.
export interface IDownloadUrlResponse {
  downloadUrl: string;
}
