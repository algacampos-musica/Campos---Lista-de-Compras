
export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  isBought: boolean;
}

export interface Category {
  id:string;
  name: string;
  items: ShoppingItem[];
}