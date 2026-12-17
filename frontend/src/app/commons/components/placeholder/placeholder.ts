import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-placeholder',
  imports: [MatButtonModule, MatIcon, RouterLink],
  template: `
    <section class="card">
      <h1>{{ page.title }}</h1>
      <p>{{ page.data['description'] }}</p>
      <a matButton="filled" routerLink="/">
        <mat-icon>arrow_back</mat-icon>
        Back to overview
      </a>
    </section>
  `,
  styles: 'a { margin-top: var(--space-5); }',
})
export class Placeholder {
  protected readonly page = inject(ActivatedRoute).snapshot;
}
