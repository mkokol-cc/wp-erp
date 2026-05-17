export interface WooOrderListParams {

  page?: number;

  per_page?: number;

  search?: string;

  customer?: number;

  product?: number;

  status?:
    | 'pending'
    | 'processing'
    | 'on-hold'
    | 'completed'
    | 'cancelled'
    | 'refunded'
    | 'failed';

  order?: 'asc' | 'desc';

  orderby?:
    | 'date'
    | 'modified'
    | 'id'
    | 'include'
    | 'title';

}