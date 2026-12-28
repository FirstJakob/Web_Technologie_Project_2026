import { computed, type Signal } from "@angular/core";
import { HttpErrorResponse, httpResource } from "@angular/common/http";

// Transition helper for what the GET request at a specified endpoint returns.

// Object representing the state of HTTP request.
export type RequestState<T> =
  | { status: "loading" }
  | { status: "empty" }
  | { status: "error"; message: string }
  | { status: "data"; data: T };

export function errorMessage(error: unknown): string {
  if (error instanceof HttpErrorResponse) {
    if (error.status === 0) {
      return "Cannot reach the server. Please try again.";
    }
    if (error.status === 401) {
      return "Your session has expired. Please sign in again.";
    }
    if (error.status === 403) {
      return "You do not have access to this content.";
    }
    if (error.status === 404) {
      return "The requested content was not found.";
    }
  }
  return "Something went wrong. Please try again.";
}

// Function gets an endpoint, calls GET with computed and return the state signal and retry function. State recomputed on resource change.
export function toRequestState<T>(
  request: () => string,
  isEmpty?: (data: T) => boolean,
): { state: Signal<RequestState<T>>; retry: () => void } {
  const resource = httpResource<T>(request);

  // State is a signal that is (re)computed from resource change.
  const state = computed<RequestState<T>>(() => {
    const status = resource.status();
    if (status === "error") {
      return { status: "error", message: errorMessage(resource.error()) };
    }
    if (status !== "resolved") {
      return { status: "loading" };
    }
    const data = resource.value();
    // If resolved send data or empty
    // Check if data is empty if isEmpty is not provided by checking if it is an empty array.
    const isEmptyCheck =
      isEmpty ?? ((data: T) => Array.isArray(data) && data.length === 0);
    if (data === undefined || isEmptyCheck(data)) {
      return { status: "empty" };
    }
    // return data if it is not empty and not resolved/ error.
    return { status: "data", data };
  });

  return { state, retry: () => resource.reload() };
}
