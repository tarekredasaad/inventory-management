import { Component, OnInit, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { AssetService } from '../../../core/services/asset.service';
import { LocationService } from '../../../core/services/location.service';
import { Asset, Location } from '../../../models';

@Component({
  selector: 'app-asset-detail',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, RouterLink],
  templateUrl: './asset-detail.component.html',
  styleUrl: './asset-detail.component.css',
})
export class AssetDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly assetService = inject(AssetService);
  private readonly locationService = inject(LocationService);

  asset: Asset | null = null;
  locationName = '—';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    forkJoin({
      asset: this.assetService.getById(id),
      locations: this.locationService.getAll(),
    }).subscribe(({ asset, locations }) => {
      this.asset = asset;
      this.locationName =
        locations.find((l) => l.id === asset.locationId)?.description ?? '—';
    });
  }
}
