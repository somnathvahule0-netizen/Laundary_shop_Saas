export interface RateItem {
  id: string;
  name: string;
  unit: string;
  price: number;
}

export interface ShopProfile {
  id: string;
  owner_id: string;
  slug: string;
  shop_name: string;
  whatsapp_number: string;
  address: string;
  subscription_status: string;
  rate_card: RateItem[];
}

export interface OrderRow {
  id: string;
  order_code: string;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  service_type: string;
  estimated_qty: number;
  final_qty: number;
  total_amount: number;
  payment_status: "UNPAID" | "PAID_UPI" | "PAID_CASH";
  order_status: "PENDING" | "PICKED_UP" | "IN_PROCESS" | "READY" | "DELIVERED" | "CANCELLED";
  notes: string;
  created_at: string;
}
