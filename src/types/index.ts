export type ProductCategory =
  | 'Baseball Cap'
  | 'Snapback'
  | 'Bucket Hat'
  | 'Trucker'
  | 'Beanie';

export type Grade = 'A' | 'B' | 'C' | 'D';

export type CustomerType = 'eceran' | 'grosir';

export type SalesChannel =
  | 'Offline'
  | 'WhatsApp'
  | 'Shopee'
  | 'TikTok Shop'
  | 'Tokopedia';

export type PaymentStatus = 'LUNAS' | 'DP';

export type ExpenseCategory =
  | 'Kardus Packing'
  | 'Bordir/Sablon'
  | 'Iklan'
  | 'Lakban & Perlengkapan'
  | 'Lainnya';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  color: string;
  grade: Grade;
  cost_price: number;
  retail_price: number;
  wholesale_price: number;
  stock: number;
  created_at: string;
}

export interface TransactionItem {
  id?: string;
  transaction_id?: string;
  product_id: string | null;
  product_name: string;
  grade: Grade;
  qty: number;
  unit_price: number;
  cost_price: number;
  subtotal: number;
}

export interface Transaction {
  id: string;
  invoice_number: string;
  customer_name: string;
  customer_type: CustomerType;
  channel: SalesChannel;
  subtotal: number;
  discount: number;
  admin_fee: number;
  total_amount: number;
  net_profit: number;
  payment_status: PaymentStatus;
  created_at: string;
  items?: TransactionItem[];
}

export interface Expense {
  id: string;
  title: string;
  category: ExpenseCategory;
  amount: number;
  notes?: string;
  expense_date: string;
  created_at: string;
}
