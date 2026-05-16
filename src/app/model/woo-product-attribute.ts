export interface WooProductAttribute {
  id?: number;

  name: string;
  slug?: string;

  visible?: boolean;
  variation?: boolean;

  options?: string[];
}