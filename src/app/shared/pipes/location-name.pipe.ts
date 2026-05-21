import { Pipe, PipeTransform } from '@angular/core';
import { Location } from '../../models';

@Pipe({ name: 'locationName', standalone: true })
export class LocationNamePipe implements PipeTransform {
  transform(locationId: number, locations: Location[] | null): string {
    if (!locations?.length) return '—';
    return locations.find((l) => l.id === locationId)?.description ?? '—';
  }
}
