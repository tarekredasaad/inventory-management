export interface StockTaking {
  id: number;
  time: string;
  locationId: number;
}

export interface StockTakingDetail {
  assetId: number;
  stockTakingId: number;
  isFound: boolean;
}

export interface CreateStockTakingDto {
  locationId: number;
  details: Pick<StockTakingDetail, 'assetId' | 'isFound'>[];
}

export interface StockTakingWithDetails extends StockTaking {
  details: StockTakingDetail[];
}
