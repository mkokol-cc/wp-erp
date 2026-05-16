import { WooCategory } from "./woo-category";
import { WooDimensions } from "./woo-dimensions";
import { WooMetaData } from "./woo-meta-data";
import { WooProductAttribute } from "./woo-product-attribute";
import { WooProductImage } from "./woo-product-image";
import { WooProductStatus } from "./woo-product-status.type";
import { WooProductType } from "./woo-product-type.type";

export interface WooProduct {
  id?: number;

  name: string;
  slug?: string;
  permalink?: string;

  type: WooProductType;
  status: WooProductStatus;

  featured: boolean;
  catalog_visibility: string;

  description?: string;
  short_description?: string;

  sku?: string;

  price?: string;
  regular_price?: string;
  sale_price?: string;

  on_sale?: boolean;

  purchasable?: boolean;

  total_sales?: number;

  virtual?: boolean;
  downloadable?: boolean;

  tax_status?: string;
  tax_class?: string;

  manage_stock?: boolean;
  stock_quantity?: number | null;
  stock_status?: string;

  sold_individually?: boolean;

  weight?: string;

  dimensions?: WooDimensions;

  shipping_required?: boolean;
  shipping_taxable?: boolean;

  categories?: WooCategory[];

  images?: WooProductImage[];

  attributes?: WooProductAttribute[];

  average_rating?: string;
  rating_count?: number;

  related_ids?: number[];

  meta_data?: WooMetaData[];
}