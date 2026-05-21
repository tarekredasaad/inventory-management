import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Asset, Location } from '../../../models';

@Component({
  selector: 'app-asset-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './asset-form.component.html',
  styleUrl: './asset-form.component.css',
})
export class AssetFormComponent implements OnChanges {
  private readonly fb = inject(FormBuilder);

  @Input() asset: Asset | null = null;
  @Input() locations: Location[] = [];
  @Input() submitting = false;
  @Output() save = new EventEmitter<{
    description: string;
    tag: string;
    locationId: number;
  }>();
  @Output() cancel = new EventEmitter<void>();

  readonly form = this.fb.nonNullable.group({
    description: ['', [Validators.required, Validators.maxLength(200)]],
    tag: ['', [Validators.required, Validators.maxLength(50)]],
    locationId: [0, [Validators.required, Validators.min(1)]],
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['asset'] || changes['locations']) {
      this.form.patchValue({
        description: this.asset?.description ?? '',
        tag: this.asset?.tag ?? '',
        locationId: this.asset?.locationId ?? this.locations[0]?.id ?? 0,
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.save.emit(this.form.getRawValue());
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
