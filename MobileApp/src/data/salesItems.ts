export interface SalesItem {
  id: string;
  name: string;
  price: number;
  category: string;
}

export const salesCatalog: SalesItem[] = [
  {id: '1', name: 'Batchoy Bowl', price: 85.0, category: 'Main'},
  {id: '2', name: 'Softdrinks', price: 25.0, category: 'Beverage'},
  {id: '3', name: 'Rice', price: 15.0, category: 'Side'},
  {id: '4', name: 'Lechon Kawali', price: 120.0, category: 'Main'},
  {id: '5', name: 'Iced Tea', price: 30.0, category: 'Beverage'},
  {id: '6', name: 'Pancit Canton', price: 65.0, category: 'Main'},
  {id: '7', name: 'Halo-Halo', price: 55.0, category: 'Dessert'},
  {id: '8', name: 'Garlic Rice', price: 20.0, category: 'Side'},
];
