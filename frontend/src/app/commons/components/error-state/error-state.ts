import { Component, input, output } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatIcon } from "@angular/material/icon";

@Component({
  imports: [MatIcon, MatButtonModule],
  selector: "app-error-state",
  styleUrl: "./error-state.scss",
  templateUrl: "./error-state.html",
})
export class ErrorState {
  // Default error icon. Use "error" instead of "error_outline" if we want filled in circle
  readonly icon = input("error_outline");
  readonly message = input.required<string>();
  // retryLabel and retry are optional, but if retryLabel is provided, retry must also be provided
  // request-state.ts has the retry function as a return value, allowing Manager to call it on button click
  readonly retryLabel = input<string>();
  readonly retry = output<void>();
}
