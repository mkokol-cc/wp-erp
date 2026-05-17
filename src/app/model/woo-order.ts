import { WooOrderBilling } from "./woo-order-billing";
import { WooOrderLineItem } from "./woo-order-line-item";
import { WooOrderShipping } from "./woo-order-shipping";

export interface WooOrder {

  id?: number;

  parent_id?: number;

  status?:
    | 'pending'
    | 'processing'
    | 'on-hold'
    | 'completed'
    | 'cancelled'
    | 'refunded'
    | 'failed'
    | 'checkout-draft';

  currency?: string;

  total?: string;

  total_tax?: string;

  shipping_total?: string;

  discount_total?: string;

  customer_id?: number;

  order_key?: string;

  created_via?: string;

  customer_note?: string;

  payment_method?: string;

  payment_method_title?: string;

  transaction_id?: string;

  customer_ip_address?: string;

  customer_user_agent?: string;

  date_created?: string;

  date_modified?: string;

  date_completed?: string;

  date_paid?: string;

  billing?: WooOrderBilling;

  shipping?: WooOrderShipping;

  line_items?: WooOrderLineItem[];

  payment_url?: string;

  needs_payment?: boolean;

  needs_processing?: boolean;

}