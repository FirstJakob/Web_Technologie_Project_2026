import { Component, input, model } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-inbox-controls',
  imports: [MatIcon],
  templateUrl: './inbox-controls.html',
  styleUrl: './inbox-controls.scss',
})
export class InboxControls {
  readonly resultCount = input.required<number>();
  readonly search = model('');
}
