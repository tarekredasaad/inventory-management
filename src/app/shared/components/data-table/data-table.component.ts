import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';

export interface TableColumn<T> {
  key: string;
  header: string;
  cell?: (row: T) => string | number;
}

export interface TableAction<T> {
  icon: string;
  label: string;
  color?: 'primary' | 'warn' | 'accent';
  handler: (row: T) => void;
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [MatTableModule, MatButtonModule, MatIconModule],
  templateUrl: './data-table.component.html',
  styleUrl: './data-table.component.css',
})
export class DataTableComponent<T extends object> {
  @Input({ required: true }) columns: TableColumn<T>[] = [];
  @Input({ required: true }) data: T[] = [];
  @Input() actions: TableAction<T>[] = [];
  @Output() rowClick = new EventEmitter<T>();

  get displayedColumns(): string[] {
    const keys = this.columns.map((c) => c.key);
    return this.actions.length ? [...keys, 'actions'] : keys;
  }

  cellValue(row: T, column: TableColumn<T>): string | number {
    if (column.cell) {
      return column.cell(row);
    }
    const value = (row as Record<string, unknown>)[column.key];
    return value === null || value === undefined ? '—' : String(value);
  }

  onRowClick(row: T): void {
    this.rowClick.emit(row);
  }
}
