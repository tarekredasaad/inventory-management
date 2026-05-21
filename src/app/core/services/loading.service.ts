import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  private readonly _activeRequests = signal(0);
  readonly isLoading = signal(false);

  show(): void {
    const count = this._activeRequests() + 1;
    this._activeRequests.set(count);
    this.isLoading.set(true);
  }

  hide(): void {
    const count = Math.max(0, this._activeRequests() - 1);
    this._activeRequests.set(count);
    this.isLoading.set(count > 0);
  }
}
