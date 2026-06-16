import type {
  BranchInventorySetting,
  InventoryItem,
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
): Promise<SubmitInventoryReportResponse> => {
  const response = await apiClient.post<SubmitInventoryReportResponse>(
    '/inventoryreport/submit',
    {items: items.map(mapToSubmitItem)},
  );
  return response.data;
};
