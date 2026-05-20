export interface WooAnalyticsCustomer {
  id: number;

  user_id: number;

  username: string;

  name: string;

  first_name: string;

  last_name: string;

  email: string;

  country: string;

  city: string;

  state: string;

  postcode: string;

  date_registered: string | null;

  date_last_active: string | null;

  date_last_order: string | null;

  orders_count: number;

  total_spend: number;

  avg_order_value: number;

  date_registered_gmt: string | null;

  date_last_active_gmt: string | null;
}