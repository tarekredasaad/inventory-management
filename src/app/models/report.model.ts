export interface ReportAssetItem {
  id: number;
  description: string;
  tag: string;
  expectedLocation?: string;
  actualLocation?: string;
}

export interface InventoryReport {
  stockTakingId: number;
  locationName: string;
  sessionTime: string;
  foundInCorrectLocation: ReportAssetItem[];
  missingAssets: ReportAssetItem[];
  unexpectedAssets: ReportAssetItem[];
  assetsFromOtherLocations: ReportAssetItem[];
}
