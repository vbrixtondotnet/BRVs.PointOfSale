export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
}

export const initialProducts: Product[] = [
  {id: '1', name: 'Batchoy Bowl', price: 85.0, stock: 24, category: 'Main'},
  {id: '2', name: 'Softdrinks', price: 25.0, stock: 48, category: 'Beverage'},
  {id: '3', name: 'Rice', price: 15.0, stock: 60, category: 'Side'},
  {id: '4', name: 'Lechon Kawali', price: 120.0, stock: 12, category: 'Main'},
  {id: '5', name: 'Iced Tea', price: 30.0, stock: 36, category: 'Beverage'},
  {id: '6', name: 'Pancit Canton', price: 65.0, stock: 18, category: 'Main'},
];
