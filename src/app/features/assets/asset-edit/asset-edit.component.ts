import { Component, OnInit, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { AssetService } from '../../../core/services/asset.service';
import { LocationService } from '../../../core/services/location.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Asset, Location } from '../../../models';
import { AssetFormComponent } from '../asset-form/asset-form.component';

@Component({
  selector: 'app-asset-edit',
  standalone: true,
  imports: [MatCardModule, AssetFormComponent],
  templateUrl: './asset-edit.component.html',
  styleUrl: './asset-edit.component.css',
})
export class AssetEditComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly assetService = inject(AssetService);
  private readonly locationService = inject(LocationService);
  private readonly notifications = inject(NotificationService);

  asset: Asset | null = null;
  locations: Location[] = [];
  submitting = false;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    forkJoin({
      asset: this.assetService.getById(id),
      locations: this.locationService.getAll(),
    }).subscribe(({ asset, locations }) => {
      this.asset = asset;
      this.locations = locations;
    });
  }

  save(dto: { description: string; tag: string; locationId: number }): void {
    if (!this.asset) return;
    this.submitting = true;
    this.assetService.update(this.asset.id, dto).subscribe({
      next: () => {
        this.notifications.success('Asset updated');
        this.router.navigate(['/assets']);
      },
      error: () => {
        this.submitting = false;
      },
      complete: () => {
        this.submitting = false;
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/assets']);
  }
}
