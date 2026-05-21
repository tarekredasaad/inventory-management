import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { InventoryReport } from '../../../models';

@Component({
  selector: 'app-report-summary-cards',
  standalone: true,
  imports: [MatCardModule, MatIconModule],
  templateUrl: './report-summary-cards.component.html',
  styleUrl: './report-summary-cards.component.css',
})
export class ReportSummaryCardsComponent {
  @Input({ required: true }) report!: InventoryReport;
}
