import { Component, OnInit, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { filter, switchMap } from 'rxjs/operators';
import { AssetService } from '../../../core/services/asset.service';
import { LocationService } from '../../../core/services/location.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Asset, Location } from '../../../models';
import {
  DataTableComponent,
  TableAction,
  TableColumn,
} from '../../../shared/components/data-table/data-table.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { SearchBoxComponent } from '../../../shared/components/search-box/search-box.component';
import { LocationNamePipe } from '../../../shared/pipes/location-name.pipe';
import { ConfirmDialogService } from '../../../shared/services/confirm-dialog.service';

@Component({
  selector: 'app-asset-list',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
    DataTableComponent,
    EmptyStateComponent,
    SearchBoxComponent,
    PaginationComponent,
  ],
  templateUrl: './asset-list.component.html',
  styleUrl: './asset-list.component.css',
})
export class AssetListComponent implements OnInit {
  private readonly assetService = inject(AssetService);
  private readonly locationService = inject(LocationService);
  private readonly confirm = inject(ConfirmDialogService);
  private readonly notifications = inject(NotificationService);
  private readonly router = inject(Router);

  locations: Location[] = [];
  allAssets: Asset[] = [];
  filtered: Asset[] = [];
  searchTerm = '';
  page = 1;
  pageSize = 10;

  readonly columns: TableColumn<Asset>[] = [
    { key: 'id', header: 'ID' },
    { key: 'description', header: 'Description' },
    { key: 'tag', header: 'Tag' },
    {
      key: 'locationId',
      header: 'Location',
      cell: (row) => this.locationLabel(row.locationId),
    },
  ];

  readonly actions: TableAction<Asset>[] = [
    {
      icon: 'visibility',
      label: 'View',
      handler: (row) => this.router.navigate(['/assets', row.id]),
    },
    {
      icon: 'edit',
      label: 'Edit',
      handler: (row) => this.router.navigate(['/assets', row.id, 'edit']),
    },
    {
      icon: 'delete',
      label: 'Delete',
      color: 'warn',
      handler: (row) => this.delete(row),
    },
  ];

  ngOnInit(): void {
    forkJoin({
      assets: this.assetService.getAll(),
      locations: this.locationService.getAll(),
    }).subscribe(({ assets, locations }) => {
      this.allAssets = assets;
      this.locations = locations;
      this.applyFilter();
    });
  }

  get paginated(): Asset[] {
    const start = (this.page - 1) * this.pageSize;
    return this.filtered.slice(start, start + this.pageSize);
  }

  onSearch(term: string): void {
    this.searchTerm = term.toLowerCase();
    this.applyFilter();
    this.page = 1;
  }

  onPageChange(page: number): void {
    this.page = page;
  }

  locationLabel(id: number): string {
    return this.locations.find((l) => l.id === id)?.description ?? '—';
  }

  private applyFilter(): void {
    this.filtered = this.allAssets.filter((a) => {
      if (!this.searchTerm) return true;
      return (
        a.description.toLowerCase().includes(this.searchTerm) ||
        a.tag.toLowerCase().includes(this.searchTerm) ||
        String(a.id).includes(this.searchTerm)
      );
    });
  }

  private delete(asset: Asset): void {
    this.confirm
      .open({
        title: 'Delete asset',
        message: `Delete "${asset.description}" (${asset.tag})?`,
        confirmText: 'Delete',
        warn: true,
      })
      .pipe(
        filter((ok) => !!ok),
        switchMap(() => this.assetService.delete(asset.id))
      )
      .subscribe({
        next: () => {
          this.notifications.success('Asset deleted');
          this.ngOnInit();
        },
      });
  }
}
