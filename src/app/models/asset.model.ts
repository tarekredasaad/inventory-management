export interface Asset {
  id: number;
  description: string;
  tag: string;
  locationId: number;
}

export interface CreateAssetDto {
  description: string;
  tag: string;
  locationId: number;
}

export interface UpdateAssetDto {
  description: string;
  tag: string;
  locationId: number;
}
