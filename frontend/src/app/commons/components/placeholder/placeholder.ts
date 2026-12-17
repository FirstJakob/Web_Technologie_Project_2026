import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-placeholder',
  imports: [RouterLink],
  template: `
    <section class="card">
      <h1>{{ page.title }}</h1>
      <p>{{ page.data['description'] }}</p>
      <a routerLink="/">Back to overview</a>
    </section>
  `,
})
export class Placeholder {
  protected readonly page = inject(ActivatedRoute).snapshot;
}
