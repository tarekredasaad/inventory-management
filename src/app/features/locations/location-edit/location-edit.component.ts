import { Component, OnInit, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { ActivatedRoute, Router } from '@angular/router';
import { LocationService } from '../../../core/services/location.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Location } from '../../../models';
import { LocationFormComponent } from '../location-form/location-form.component';

@Component({
  selector: 'app-location-edit',
  standalone: true,
  imports: [MatCardModule, LocationFormComponent],
  templateUrl: './location-edit.component.html',
  styleUrl: './location-edit.component.css',
})
export class LocationEditComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly locationService = inject(LocationService);
  private readonly notifications = inject(NotificationService);

  location: Location | null = null;
  submitting = false;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.locationService.getById(id).subscribe((loc) => {
      this.location = loc;
    });
  }

  save(dto: { description: string }): void {
    if (!this.location) return;
    this.submitting = true;
    this.locationService.update(this.location.id, dto).subscribe({
      next: () => {
        this.notifications.success('Location updated');
        this.router.navigate(['/locations']);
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
    this.router.navigate(['/locations']);
  }
}
