import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';
import { LocationService } from '../../../core/services/location.service';
import { NotificationService } from '../../../core/services/notification.service';
import { LocationFormComponent } from '../location-form/location-form.component';

@Component({
  selector: 'app-location-create',
  standalone: true,
  imports: [MatCardModule, LocationFormComponent],
  templateUrl: './location-create.component.html',
  styleUrl: './location-create.component.css',
})
export class LocationCreateComponent {
  private readonly locationService = inject(LocationService);
  private readonly notifications = inject(NotificationService);
  private readonly router = inject(Router);

  submitting = false;

  save(dto: { description: string }): void {
    this.submitting = true;
    this.locationService.create(dto).subscribe({
      next: () => {
        this.notifications.success('Location created');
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
