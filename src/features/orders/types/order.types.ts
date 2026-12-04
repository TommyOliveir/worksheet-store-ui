export interface IPurchasedWorksheet {
  id: string;
  title: string;
  slug: string;
}

export interface IPurchaseOrderItem {
  id: string;
  worksheetId: string;
  price: number | string;
  worksheet: IPurchasedWorksheet;
}

export interface IPurchaseOrder {
  id: string;
  totalAmount: number | string;
  status: string;
  createdAt: string;
  items: IPurchaseOrderItem[];
}
