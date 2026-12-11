import React, { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { children: ReactNode; fallback?: ReactNode };
type State = { hasError: boolean; error?: Error };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };
  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    const event = {
      type: "render_error",
      message: error.message,
      stack: error.stack,
      componentStack: info.componentStack,
      timestamp: new Date().toISOString(),
    };
    console.error("[TaskBoard diagnostic]", event);
    try {
      const key = "taskboard-diagnostics";
      const previous = JSON.parse(
        sessionStorage.getItem(key) ?? "[]",
      ) as unknown[];
      sessionStorage.setItem(
        key,
        JSON.stringify([...previous.slice(-19), event]),
      );
    } catch {
      /* Storage may be unavailable; console diagnostics remain. */
    }
  }
  reset = () => this.setState({ hasError: false, error: undefined });
  render() {
    if (this.state.hasError)
      return (
        this.props.fallback ?? (
          <section
            role="alert"
            className="rounded-xl border border-red-300 bg-red-50 p-6 text-red-950"
          >
            <h2 className="text-lg font-semibold">
              This section hit a problem.
            </h2>
            <p className="my-2">
              Your other dashboard sections are still available.
            </p>
            <button
              className="focus-ring rounded-lg bg-red-700 px-4 py-2 text-white"
              onClick={this.reset}
            >
              Try again
            </button>
          </section>
        )
      );
    return this.props.children;
  }
}
