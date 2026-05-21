import { Component, OnInit, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { ActivatedRoute } from '@angular/router';
import { ReportService } from '../../../core/services/report.service';
import { InventoryReport, ReportAssetItem } from '../../../models';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { ReportSummaryCardsComponent } from '../report-summary-cards/report-summary-cards.component';

@Component({
  selector: 'app-inventory-report',
  standalone: true,
  imports: [
    MatCardModule,
    ReportSummaryCardsComponent,
    DateFormatPipe,
    EmptyStateComponent,
  ],
  templateUrl: './inventory-report.component.html',
  styleUrl: './inventory-report.component.css',
})
export class InventoryReportComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly reportService = inject(ReportService);

  report: InventoryReport | null = null;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('stockTakingId'));
    this.reportService.getReport(id).subscribe((r) => (this.report = r));
  }

  trackItem(_index: number, item: ReportAssetItem): number {
    return item.id;
  }
}
