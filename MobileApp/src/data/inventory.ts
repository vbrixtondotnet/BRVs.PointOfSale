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

export interface ReplenishmentItem {
  id: string;
  name: string;
  qtyEnd: number;
  criticalQty: number;
  unitCost: number;
}

export interface BranchInventorySetting {
  inventoryItemId: number;
  itemName: string;
  criticalQty: number;
  unitCost: number;
}

export function buildReplenishmentItems(
  items: InventoryItem[],
  settings: BranchInventorySetting[],
): ReplenishmentItem[] {
  const settingsByItemId = new Map(
    settings.map(setting => [String(setting.inventoryItemId), setting]),
  );

  return items
    .filter(item => {
      const setting = settingsByItemId.get(item.id);
      if (!setting) {
        return false;
      }
      return item.qtyEnd <= setting.criticalQty;
    })
    .map(item => {
      const setting = settingsByItemId.get(item.id)!;
      return {
        id: item.id,
        name: item.name,
        qtyEnd: item.qtyEnd,
        criticalQty: setting.criticalQty,
        unitCost: item.unitCost,
      };
    });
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

export interface ItemNeededLine {
  id: string;
  description: string;
}

export function createItemNeededLine(): ItemNeededLine {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    description: '',
  };
}
