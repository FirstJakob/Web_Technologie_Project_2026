import { Component, input, output } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatIcon } from "@angular/material/icon";

@Component({
  imports: [MatIcon, MatButtonModule],
  selector: "app-empty-state",
  styleUrl: "./empty-state.scss",
  templateUrl: "./empty-state.html",
})

export class EmptyState {
  readonly icon = input("inbox");
  readonly message = input.required<string>();
  // actionLabel and action are optional, but if actionLabel is provided, action must also be provided
  // This allows each parent, i.e. Manager, to provide a functionality to button
  readonly actionLabel = input<string>();
  readonly action = output<void>();
}
