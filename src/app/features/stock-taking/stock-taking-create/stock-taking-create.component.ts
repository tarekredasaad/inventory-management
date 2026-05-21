import { Component, OnInit, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AssetService } from '../../../core/services/asset.service';
import { LocationService } from '../../../core/services/location.service';
import { NotificationService } from '../../../core/services/notification.service';
import { StockTakingService } from '../../../core/services/stock-taking.service';
import { Asset, Location } from '../../../models';
import { AssetChecklistComponent } from '../asset-checklist/asset-checklist.component';

@Component({
  selector: 'app-stock-taking-create',
  standalone: true,
  imports: [
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
    FormsModule,
    AssetChecklistComponent,
  ],
  templateUrl: './stock-taking-create.component.html',
  styleUrl: './stock-taking-create.component.css',
})
export class StockTakingCreateComponent implements OnInit {
  private readonly locationService = inject(LocationService);
  private readonly assetService = inject(AssetService);
  private readonly stockTakingService = inject(StockTakingService);
  private readonly notifications = inject(NotificationService);
  private readonly router = inject(Router);

  locations: Location[] = [];
  assets: Asset[] = [];
  selectedLocationId: number | null = null;
  checks: Record<number, boolean | null> = {};
  submitting = false;

  ngOnInit(): void {
    this.locationService.getAll().subscribe((l) => (this.locations = l));
  }

  onLocationChange(): void {
    if (!this.selectedLocationId) {
      this.assets = [];
      this.checks = {};
      return;
    }
    this.assetService.getByLocation(this.selectedLocationId).subscribe((a) => {
      this.assets = a;
      this.checks = Object.fromEntries(a.map((asset) => [asset.id, null]));
    });
  }

  save(): void {
    if (!this.selectedLocationId) {
      this.notifications.error('Please select a location');
      return;
    }
    const pending = this.assets.filter((a) => this.checks[a.id] === null);
    if (pending.length) {
      this.notifications.error('Mark every asset as Found or Not found');
      return;
    }
    const details = this.assets.map((a) => ({
      assetId: a.id,
      isFound: this.checks[a.id] === true,
    }));
    this.submitting = true;
    this.stockTakingService
      .create({ locationId: this.selectedLocationId, details })
      .subscribe({
        next: (session) => {
          this.notifications.success('Stock-taking session saved');
          this.router.navigate(['/stock-taking', session.id]);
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
    this.router.navigate(['/stock-taking']);
  }
}
