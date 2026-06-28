import type {
  BranchInventorySetting,
  InventoryItem,
  ItemNeededLine,
  ReplenishmentItem,
} from '../data/inventory';
import {buildReplenishmentItems} from '../data/inventory';
import apiClient from './apiClient';

export interface LatestInventoryDto {
  itemId: number;
  itemName: string;
  qtyStart: number;
  qtyEnd: number;
  unit: string;
  unitCost: number;
}

export interface BranchInventorySettingsDto {
  inventoryItemId: number;
  itemName: string;
  criticalQty: number;
  unitCost: number;
}

function mapToInventoryItem(dto: LatestInventoryDto): InventoryItem {
  return {
    id: String(dto.itemId),
    name: dto.itemName,
    qtyStart: dto.qtyStart,
    qtyEnd: dto.qtyEnd,
    unit: dto.unit,
    unitCost: dto.unitCost,
    criticalVolume: 0,
  };
}

function mapToBranchInventorySetting(
  dto: BranchInventorySettingsDto,
): BranchInventorySetting {
  return {
    inventoryItemId: dto.inventoryItemId,
    itemName: dto.itemName,
    criticalQty: dto.criticalQty,
    unitCost: dto.unitCost,
  };
}

export const getLatestInventory = async (): Promise<InventoryItem[]> => {
  const response = await apiClient.get<LatestInventoryDto[]>('/inventorylist/latest');
  return response.data.map(mapToInventoryItem);
};

export const getYesterdayInventoryStarts = async (): Promise<InventoryItem[]> => {
  const response = await apiClient.get<LatestInventoryDto[]>(
    '/inventorystart/yesterday',
  );
  return response.data.map(dto => ({
    ...mapToInventoryItem(dto),
    qtyEnd: dto.qtyEnd,
  }));
};

export interface SubmitInventoryStartItemDto {
  itemId: number;
  qtyEnd: number;
}

export interface SubmitInventoryStartResponse {
  recordCount: number;
  startDate: string;
}

export const submitInventoryStart = async (
  items: InventoryItem[],
): Promise<SubmitInventoryStartResponse> => {
  const payload = {
    items: items.map(item => ({
      itemId: Number(item.id),
      qtyEnd: item.qtyEnd,
    })),
  };
  const response = await apiClient.post<SubmitInventoryStartResponse>(
    '/inventorystart/save',
    payload,
  );
  return response.data;
};

export const getBranchInventorySettings = async (): Promise<
  BranchInventorySetting[]
> => {
  const response = await apiClient.get<BranchInventorySettingsDto[]>(
    '/branchinventorysettings',
  );
  return response.data.map(mapToBranchInventorySetting);
};

export const getReplenishmentItemsForReport = async (
  items: InventoryItem[],
): Promise<ReplenishmentItem[]> => {
  const settings = await getBranchInventorySettings();
  return buildReplenishmentItems(items, settings);
};

export interface SubmitInventoryReportItemDto {
  itemId: number;
  itemName: string;
  qtyStart: number;
  qtyEnd: number;
  unit: string;
  unitCost: number;
}

export interface SubmitInventoryReportResponse {
  inventoryReportCount: number;
  replenishmentCount: number;
  reportDate: string;
}

function mapToSubmitItem(item: InventoryItem): SubmitInventoryReportItemDto {
  return {
    itemId: Number(item.id),
    itemName: item.name,
    qtyStart: item.qtyStart,
    qtyEnd: item.qtyEnd,
    unit: item.unit,
    unitCost: item.unitCost,
  };
}

export const submitInventoryReport = async (
  items: InventoryItem[],
  itemsNeeded: ItemNeededLine[] = [],
): Promise<SubmitInventoryReportResponse> => {
  const response = await apiClient.post<SubmitInventoryReportResponse>(
    '/inventoryreport/submit',
    {
      items: items.map(mapToSubmitItem),
      itemsNeeded: itemsNeeded
        .map(line => line.description.trim())
        .filter(description => description.length > 0)
        .map(description => ({description})),
    },
  );
  return response.data;
};

export interface InventoryReportMasterDto {
  reportId: number;
  reportDate: string;
  submittedBy: string;
}

export interface InventoryReportDetailItemDto {
  itemId: number;
  itemName: string;
  qtyStart: number;
  qtyEnd: number;
  unit: string;
  unitCost: number;
}

export interface InventoryReportDetailReplenishmentDto {
  itemId: number;
  itemName: string;
  qtyEnd: number;
  criticalQty: number;
  unitCost: number;
}

export interface InventoryReportDetailDto {
  reportId: number;
  reportDate: string;
  branchId: number;
  userId: number;
  items: InventoryReportDetailItemDto[];
  replenishments: InventoryReportDetailReplenishmentDto[];
  itemsNeeded: InventoryReportDetailItemsNeededDto[];
}

export interface InventoryReportDetailItemsNeededDto {
  description: string;
}

export function formatReportDate(isoDate: string): string {
  return parseIsoDate(isoDate).toLocaleDateString('en-US', {
    month: 'long',
    day: '2-digit',
    year: 'numeric',
  });
}

function parseIsoDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function toIsoDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export interface GroupedInventoryReports {
  today: InventoryReportMasterDto[];
  yesterday: InventoryReportMasterDto[];
  lastWeek: InventoryReportMasterDto[];
  thisMonth: InventoryReportMasterDto[];
  lastMonth: InventoryReportMasterDto[];
}

export function groupInventoryReportsByPeriod(
  reports: InventoryReportMasterDto[],
): GroupedInventoryReports {
  const today = startOfDay(new Date());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const weekStart = new Date(today);
  weekStart.setDate(weekStart.getDate() - 7);

  const lastMonthRef = new Date(today);
  lastMonthRef.setMonth(lastMonthRef.getMonth() - 1);
  const lastMonthMonth = lastMonthRef.getMonth();
  const lastMonthYear = lastMonthRef.getFullYear();

  const todayKey = toIsoDateKey(today);
  const yesterdayKey = toIsoDateKey(yesterday);

  const groups: GroupedInventoryReports = {
    today: [],
    yesterday: [],
    lastWeek: [],
    thisMonth: [],
    lastMonth: [],
  };

  for (const report of reports) {
    const reportDate = parseIsoDate(report.reportDate);

    if (report.reportDate === todayKey) {
      groups.today.push(report);
    } else if (report.reportDate === yesterdayKey) {
      groups.yesterday.push(report);
    } else if (reportDate >= weekStart && reportDate < yesterday) {
      groups.lastWeek.push(report);
    } else if (
      reportDate.getMonth() === today.getMonth() &&
      reportDate.getFullYear() === today.getFullYear() &&
      reportDate < weekStart
    ) {
      groups.thisMonth.push(report);
    } else if (
      reportDate.getMonth() === lastMonthMonth &&
      reportDate.getFullYear() === lastMonthYear
    ) {
      groups.lastMonth.push(report);
    }
  }

  return groups;
}

function mapDetailItemToInventoryItem(
  item: InventoryReportDetailItemDto,
): InventoryItem {
  return {
    id: String(item.itemId),
    name: item.itemName,
    qtyStart: item.qtyStart,
    qtyEnd: item.qtyEnd,
    unit: item.unit,
    unitCost: item.unitCost,
    criticalVolume: 0,
  };
}

function mapDetailReplenishmentToReplenishmentItem(
  item: InventoryReportDetailReplenishmentDto,
): ReplenishmentItem {
  return {
    id: String(item.itemId),
    name: item.itemName,
    qtyEnd: item.qtyEnd,
    criticalQty: item.criticalQty,
    unitCost: item.unitCost,
  };
}

export const getInventoryReportMasters = async (): Promise<
  InventoryReportMasterDto[]
> => {
  const response = await apiClient.get<InventoryReportMasterDto[]>(
    '/inventoryreport/masters',
  );
  return response.data;
};

export const getInventoryReportDetail = async (
  reportId: number,
): Promise<{
  items: InventoryItem[];
  reportDate: string;
  replenishmentItems: ReplenishmentItem[];
  itemsNeeded: string[];
}> => {
  const response = await apiClient.get<InventoryReportDetailDto>(
    `/inventoryreport/${reportId}`,
  );
  const detail = response.data;
  return {
    items: detail.items.map(mapDetailItemToInventoryItem),
    reportDate: formatReportDate(detail.reportDate),
    replenishmentItems: detail.replenishments.map(
      mapDetailReplenishmentToReplenishmentItem,
    ),
    itemsNeeded: detail.itemsNeeded.map(item => item.description),
  };
};
