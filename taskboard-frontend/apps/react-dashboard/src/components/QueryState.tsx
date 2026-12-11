import type { ReactNode } from "react";

interface QueryStateProps {
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  isEmpty?: boolean;
  onRetry?: () => void;
  children: ReactNode;
}

export function QueryState({
  isLoading,
  isError,
  error,
  isEmpty,
  onRetry,
  children,
}: QueryStateProps) {
  if (isLoading) {
    return (
      <div role="status" className="ui-panel p-6">
        Loading tasks…
      </div>
    );
  }

  if (isError) {
    return (
      <section role="alert" className="ui-panel border-danger p-6">
        <h2 className="font-semibold text-danger">Unable to load tasks</h2>

        <p className="my-3 text-slate-600">
          {error?.message ?? "Something went wrong."}
        </p>

        <button type="button" className="ui-button" onClick={onRetry}>
          Try again
        </button>
      </section>
    );
  }

  if (isEmpty) {
    return <div className="ui-panel p-6 text-center">No tasks found.</div>;
  }

  return <>{children}</>;
}
