import { Component, OnInit, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { filter, switchMap } from 'rxjs';
import { LocationService } from '../../../core/services/location.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Location } from '../../../models';
import {
  DataTableComponent,
  TableAction,
  TableColumn,
} from '../../../shared/components/data-table/data-table.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { SearchBoxComponent } from '../../../shared/components/search-box/search-box.component';
import { ConfirmDialogService } from '../../../shared/services/confirm-dialog.service';

@Component({
  selector: 'app-location-list',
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
  templateUrl: './location-list.component.html',
  styleUrl: './location-list.component.css',
})
export class LocationListComponent implements OnInit {
  private readonly locationService = inject(LocationService);
  private readonly confirm = inject(ConfirmDialogService);
  private readonly notifications = inject(NotificationService);
  private readonly router = inject(Router);

  allLocations: Location[] = [];
  filtered: Location[] = [];
  searchTerm = '';
  page = 1;
  pageSize = 10;

  readonly columns: TableColumn<Location>[] = [
    { key: 'id', header: 'ID' },
    { key: 'description', header: 'Description' },
  ];

  readonly actions: TableAction<Location>[] = [
    {
      icon: 'visibility',
      label: 'View',
      handler: (row) => this.router.navigate(['/locations', row.id]),
    },
    {
      icon: 'edit',
      label: 'Edit',
      handler: (row) => this.router.navigate(['/locations', row.id, 'edit']),
    },
    {
      icon: 'delete',
      label: 'Delete',
      color: 'warn',
      handler: (row) => this.delete(row),
    },
  ];

  ngOnInit(): void {
    this.load();
  }

  get paginated(): Location[] {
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

  private load(): void {
    this.locationService.getAll().subscribe((data) => {
      this.allLocations = data;
      this.applyFilter();
    });
  }

  private applyFilter(): void {
    this.filtered = this.allLocations.filter(
      (l) =>
        !this.searchTerm ||
        l.description.toLowerCase().includes(this.searchTerm) ||
        String(l.id).includes(this.searchTerm)
    );
  }

  private delete(location: Location): void {
    this.confirm
      .open({
        title: 'Delete location',
        message: `Delete "${location.description}"? This cannot be undone.`,
        confirmText: 'Delete',
        warn: true,
      })
      .pipe(
        filter((ok) => !!ok),
        switchMap(() => this.locationService.delete(location.id))
      )
      .subscribe({
        next: () => {
          this.notifications.success('Location deleted');
          this.load();
        },
      });
  }
}
