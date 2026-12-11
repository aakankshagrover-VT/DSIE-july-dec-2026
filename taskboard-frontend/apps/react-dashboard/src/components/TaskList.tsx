import { useTasks, useCreateTask } from "../hooks/useTasks";
import { QueryState } from "./QueryState";
import { useOnlineStatus } from "../hooks/useOnlineStatus";

export default function TaskList() {
  const tasksQuery = useTasks();
  const createTask = useCreateTask();
  const isOnline = useOnlineStatus();

  const tasks = tasksQuery.data ?? [];

  function handleCreate() {
    createTask.mutate({
      title: "Review dashboard accessibility",
      userId: 1,
    });
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Task Management</h2>

        <button
          type="button"
          className="ui-button"
          disabled={createTask.isPending}
          onClick={handleCreate}
        >
          {createTask.isPending ? "Creating…" : "Add task"}
        </button>
      </div>

      {createTask.isError && (
        <p role="alert" className="text-danger">
          Unable to create task: {createTask.error.message}
        </p>
      )}

      {tasksQuery.isFetching && !tasksQuery.isPending && (
        <p role="status" className="text-sm text-slate-500">
          Refreshing tasks…
        </p>
      )}

      {tasksQuery.isError && tasks.length > 0 && (
        <div role="alert" className="rounded-lg bg-amber-50 p-3 text-amber-900">
          Refresh failed. Showing previously loaded tasks.
          <button
            type="button"
            className="ml-3 underline"
            onClick={() => tasksQuery.refetch()}
          >
            Retry
          </button>
        </div>
      )}

      <QueryState
        isLoading={tasksQuery.isPending}
        isError={tasksQuery.isError && tasks.length === 0}
        error={tasksQuery.error}
        isEmpty={tasks.length === 0}
        onRetry={() => tasksQuery.refetch()}
      >
        {!isOnline && (
          <section
            role="alert"
            className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950"
          >
            <h3 className="font-semibold">You are offline</h3>

            <p className="my-2 text-sm">
              Your internet connection is unavailable. Previously loaded tasks
              are preserved.
            </p>

            <button
              type="button"
              className="rounded-lg bg-amber-800 px-4 py-2 text-white"
              onClick={() => tasksQuery.refetch()}
            >
              Retry
            </button>
          </section>
        )}
        <div className="ui-panel divide-y divide-slate-100">
          {tasks.map((task) => (
            <article key={task.id} className="flex items-center gap-3 p-4">
              <span
                className={task.completed ? "text-green-700" : "text-slate-700"}
              >
                {task.completed ? "Completed" : "Open"}
              </span>

              <span>{task.title}</span>
            </article>
          ))}
        </div>
      </QueryState>
    </section>
  );
}
