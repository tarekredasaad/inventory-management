import { Component, OnInit, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';
import { AssetService } from '../../../core/services/asset.service';
import { LocationService } from '../../../core/services/location.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Location } from '../../../models';
import { AssetFormComponent } from '../asset-form/asset-form.component';

@Component({
  selector: 'app-asset-create',
  standalone: true,
  imports: [MatCardModule, AssetFormComponent],
  templateUrl: './asset-create.component.html',
  styleUrl: './asset-create.component.css',
})
export class AssetCreateComponent implements OnInit {
  private readonly assetService = inject(AssetService);
  private readonly locationService = inject(LocationService);
  private readonly notifications = inject(NotificationService);
  private readonly router = inject(Router);

  locations: Location[] = [];
  submitting = false;

  ngOnInit(): void {
    this.locationService.getAll().subscribe((l) => (this.locations = l));
  }

  save(dto: { description: string; tag: string; locationId: number }): void {
    this.submitting = true;
    this.assetService.create(dto).subscribe({
      next: () => {
        this.notifications.success('Asset created');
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
