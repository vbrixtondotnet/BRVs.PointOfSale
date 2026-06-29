import type {InventoryItem, ItemNeededLine} from '../data/inventory';

export type RootStackParamList = {
  Dashboard: undefined;
  InventoryMenu: undefined;
  StartInventory: undefined;
  SalesMenu: undefined;
  Inventory: undefined;
  Sales: undefined;
  SalesReportsList: undefined;
  SalesReportDetail: {
    reportId: number;
  };
  InventoryReportReview: {
    items: InventoryItem[];
    reportDate: string;
    itemsNeeded: ItemNeededLine[];
  };
  InventoryReportsList: undefined;
  InventoryReportDetail: {
    reportId: number;
  };
};
