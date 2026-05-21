import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Asset } from '../../../models';
import { FoundToggleComponent } from '../found-toggle/found-toggle.component';

export interface AssetCheckItem {
  assetId: number;
  isFound: boolean | null;
}

@Component({
  selector: 'app-asset-checklist',
  standalone: true,
  imports: [MatCardModule, FoundToggleComponent],
  templateUrl: './asset-checklist.component.html',
  styleUrl: './asset-checklist.component.css',
})
export class AssetChecklistComponent {
  @Input({ required: true }) assets: Asset[] = [];
  @Input() checks: Record<number, boolean | null> = {};
  @Output() checksChange = new EventEmitter<Record<number, boolean | null>>();

  update(assetId: number, isFound: boolean): void {
    this.checks = { ...this.checks, [assetId]: isFound };
    this.checksChange.emit(this.checks);
  }
}
