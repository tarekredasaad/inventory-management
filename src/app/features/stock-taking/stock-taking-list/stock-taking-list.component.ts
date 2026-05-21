import { Component, OnInit, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { LocationService } from '../../../core/services/location.service';
import { StockTakingService } from '../../../core/services/stock-taking.service';
import { Location, StockTaking } from '../../../models';
import {
  DataTableComponent,
  TableAction,
  TableColumn,
} from '../../../shared/components/data-table/data-table.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
@Component({
  selector: 'app-stock-taking-list',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
    DataTableComponent,
    EmptyStateComponent,
  ],
  templateUrl: './stock-taking-list.component.html',
  styleUrl: './stock-taking-list.component.css',
})
export class StockTakingListComponent implements OnInit {
  private readonly stockTakingService = inject(StockTakingService);
  private readonly locationService = inject(LocationService);
  private readonly router = inject(Router);

  sessions: StockTaking[] = [];
  locations: Location[] = [];

  readonly columns: TableColumn<StockTaking>[] = [
    { key: 'id', header: 'Session' },
    {
      key: 'time',
      header: 'Date & time',
      cell: (row) => new Date(row.time).toLocaleString(),
    },
    {
      key: 'locationId',
      header: 'Location',
      cell: (row) => this.locationName(row.locationId),
    },
  ];

  readonly actions: TableAction<StockTaking>[] = [
    {
      icon: 'visibility',
      label: 'View',
      handler: (row) => this.router.navigate(['/stock-taking', row.id]),
    },
    {
      icon: 'assessment',
      label: 'Report',
      handler: (row) => this.router.navigate(['/reports', row.id]),
    },
  ];

  ngOnInit(): void {
    forkJoin({
      sessions: this.stockTakingService.getAll(),
      locations: this.locationService.getAll(),
    }).subscribe(({ sessions, locations }) => {
      this.sessions = sessions;
      this.locations = locations;
    });
  }

  locationName(id: number): string {
    return this.locations.find((l) => l.id === id)?.description ?? '—';
  }
}
