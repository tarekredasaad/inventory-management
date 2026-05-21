import { Injectable } from '@angular/core';
import { Asset, Location, StockTaking, StockTakingDetail } from '../../models';

const STORAGE_KEY = 'ims_mock_data';

interface MockStore {
  locations: Location[];
  assets: Asset[];
  stockTakings: StockTaking[];
  stockTakingDetails: StockTakingDetail[];
  nextLocationId: number;
  nextAssetId: number;
  nextStockTakingId: number;
}

@Injectable({ providedIn: 'root' })
export class MockDataStore {
  private store: MockStore;

  constructor() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      this.store = JSON.parse(saved) as MockStore;
    } else {
      this.store = this.seedData();
      this.persist();
    }
  }

  get locations(): Location[] {
    return [...this.store.locations];
  }

  get assets(): Asset[] {
    return [...this.store.assets];
  }

  get stockTakings(): StockTaking[] {
    return [...this.store.stockTakings];
  }

  get stockTakingDetails(): StockTakingDetail[] {
    return [...this.store.stockTakingDetails];
  }

  addLocation(description: string): Location {
    const location: Location = {
      id: this.store.nextLocationId++,
      description,
    };
    this.store.locations.push(location);
    this.persist();
    return location;
  }

  updateLocation(id: number, description: string): Location | undefined {
    const loc = this.store.locations.find((l) => l.id === id);
    if (!loc) return undefined;
    loc.description = description;
    this.persist();
    return { ...loc };
  }

  deleteLocation(id: number): boolean {
    const hasAssets = this.store.assets.some((a) => a.locationId === id);
    if (hasAssets) return false;
    this.store.locations = this.store.locations.filter((l) => l.id !== id);
    this.persist();
    return true;
  }

  getLocation(id: number): Location | undefined {
    return this.store.locations.find((l) => l.id === id);
  }

  addAsset(dto: Omit<Asset, 'id'>): Asset {
    const asset: Asset = { ...dto, id: this.store.nextAssetId++ };
    this.store.assets.push(asset);
    this.persist();
    return asset;
  }

  updateAsset(id: number, dto: Omit<Asset, 'id'>): Asset | undefined {
    const asset = this.store.assets.find((a) => a.id === id);
    if (!asset) return undefined;
    Object.assign(asset, dto);
    this.persist();
    return { ...asset };
  }

  deleteAsset(id: number): boolean {
    this.store.assets = this.store.assets.filter((a) => a.id !== id);
    this.persist();
    return true;
  }

  getAsset(id: number): Asset | undefined {
    return this.store.assets.find((a) => a.id === id);
  }

  isTagUnique(tag: string, excludeId?: number): boolean {
    return !this.store.assets.some(
      (a) => a.tag.toLowerCase() === tag.toLowerCase() && a.id !== excludeId
    );
  }

  addStockTaking(
    locationId: number,
    details: Pick<StockTakingDetail, 'assetId' | 'isFound'>[]
  ): StockTaking {
    const stockTaking: StockTaking = {
      id: this.store.nextStockTakingId++,
      time: new Date().toISOString(),
      locationId,
    };
    this.store.stockTakings.push(stockTaking);
    for (const d of details) {
      this.store.stockTakingDetails.push({
        stockTakingId: stockTaking.id,
        assetId: d.assetId,
        isFound: d.isFound,
      });
    }
    this.persist();
    return stockTaking;
  }

  getStockTaking(id: number): StockTaking | undefined {
    return this.store.stockTakings.find((s) => s.id === id);
  }

  getDetailsForStockTaking(stockTakingId: number): StockTakingDetail[] {
    return this.store.stockTakingDetails.filter(
      (d) => d.stockTakingId === stockTakingId
    );
  }

  private persist(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.store));
  }

  private seedData(): MockStore {
    return {
      locations: [
        { id: 1, description: 'Main Warehouse' },
        { id: 2, description: 'Office Building A' },
        { id: 3, description: 'Remote Site B' },
      ],
      assets: [
        { id: 1, description: 'Laptop Dell XPS', tag: 'RFID-001', locationId: 1 },
        { id: 2, description: 'Office Chair', tag: 'RFID-002', locationId: 2 },
        { id: 3, description: 'Projector Epson', tag: 'RFID-003', locationId: 1 },
        { id: 4, description: 'Network Switch', tag: 'RFID-004', locationId: 3 },
      ],
      stockTakings: [],
      stockTakingDetails: [],
      nextLocationId: 4,
      nextAssetId: 5,
      nextStockTakingId: 1,
    };
  }
}
