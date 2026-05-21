import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';

@Component({
  selector: 'app-found-toggle',
  standalone: true,
  imports: [MatButtonToggleModule],
  templateUrl: './found-toggle.component.html',
  styleUrl: './found-toggle.component.css',
})
export class FoundToggleComponent {
  @Input() isFound: boolean | null = null;
  @Output() isFoundChange = new EventEmitter<boolean>();

  setFound(found: boolean): void {
    this.isFound = found;
    this.isFoundChange.emit(found);
  }
}
