export interface InventoryItem {
  id: string;
  name: string;
  qtyStart: number;
  qtyEnd: number;
  unit: string;
  unitCost: number;
  criticalVolume: number;
}

export const initialInventory: InventoryItem[] = [
  {
    id: '1',
    name: 'Pork',
    qtyStart: 10,
    qtyEnd: 10,
    unit: 'Pack',
    unitCost: 200,
    criticalVolume: 2,
  },
  {
    id: '2',
    name: 'Beef',
    qtyStart: 10,
    qtyEnd: 10,
    unit: 'Pack',
    unitCost: 200,
    criticalVolume: 2,
  },
  {
    id: '3',
    name: 'Liver',
    qtyStart: 10,
    qtyEnd: 10,
    unit: 'Pack',
    unitCost: 200,
    criticalVolume: 2,
  },
  {
    id: '4',
    name: 'Eggs',
    qtyStart: 150,
    qtyEnd: 150,
    unit: 'Pieces',
    unitCost: 8.16,
    criticalVolume: 30,
  },
  {
    id: '5',
    name: 'Fresh Miki',
    qtyStart: 2,
    qtyEnd: 2,
    unit: 'Bag',
    unitCost: 210,
    criticalVolume: 0,
  },
  {
    id: '6',
    name: 'Chicharon',
    qtyStart: 3,
    qtyEnd: 3,
    unit: 'Pack',
    unitCost: 150,
    criticalVolume: 0,
  },
];

export function needsReplenishment(item: InventoryItem): boolean {
  return item.qtyEnd <= item.criticalVolume;
}

export function getReplenishmentItems(items: InventoryItem[]): InventoryItem[] {
  return items.filter(needsReplenishment);
}

export function calcUnitsSpent(qtyStart: number, qtyEnd: number): number {
  return qtyStart - qtyEnd;
}

export function calcCost(unitCost: number, unitsSpent: number): number {
  return roundCurrency(unitCost * unitsSpent);
}

export function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

export function formatUnitCost(value: number): string {
  return value.toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatCurrency(value: number): string {
  return `₱${formatUnitCost(value)}`;
}
