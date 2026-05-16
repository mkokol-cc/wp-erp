export interface WooProductListParams {

  page?: number;

  per_page?: number;

  search?: string;

  orderby?:
    | 'date'
    | 'title'
    | 'id'
    | 'include'
    | 'name'
    | 'slug'
    | 'price'
    | 'popularity'
    | 'rating'
    | 'menu_order';

  order?: 'asc' | 'desc';

  status?:
    | 'draft'
    | 'pending'
    | 'private'
    | 'publish';

  featured?: boolean;

  sku?: string;

  category?: string;

  stock_status?:
    | 'instock'
    | 'outofstock'
    | 'onbackorder';

  min_price?: string;

  max_price?: string;

  on_sale?: boolean;

}