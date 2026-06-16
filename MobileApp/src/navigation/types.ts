import type {InventoryItem} from '../data/inventory';

export type RootStackParamList = {
  Dashboard: undefined;
  Inventory: undefined;
  Sales: undefined;
  InventoryReportReview: {
    items: InventoryItem[];
    reportDate: string;
  };
};
