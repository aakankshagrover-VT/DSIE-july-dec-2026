import { useMemo, useState, Profiler } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Task } from "@taskboard/contracts";
import { fetchTasks } from "../lib/api";
import { DataTable, type Column } from "../components/DataTable";
import { ErrorBoundary } from "../components/ErrorBoundary";
import ErrorDemo from "../components/ErrorDemo";
import type { ProfilerOnRenderCallback } from "react";
import { useNavigate } from "react-router-dom";
import { usePagination } from "../hooks/usePagination";
import { SearchInput } from "../components/SearchInput";
import { FilterSelect } from "../components/FilterSelect";
import { Pagination } from "../components/Pagination";
import { StatusBadge } from "../components/StatusBadge";
import TaskList from "../components/TaskList";
const taskKeys = {
  all: ["tasks"] as const,
  list: () => [...taskKeys.all, "list"] as const,
};

function handleDashboardProfile(
  id: string,
  phase: "mount" | "update" | "nested-update",
  actualDuration: number,
  baseDuration: number,
  startTime: number,
  commitTime: number,
) {
  console.table({
    component: id,
    phase,
    actualDuration: `${actualDuration.toFixed(2)} ms`,
    baseDuration: `${baseDuration.toFixed(2)} ms`,
    startTime: `${startTime.toFixed(2)} ms`,
    commitTime: `${commitTime.toFixed(2)} ms`,
  });
}

export default function Dashboard() {
  const [showCompleted, setShowCompleted] = useState(true);
  const query = useQuery({
    queryKey: taskKeys.list(),
    queryFn: ({ signal }) => fetchTasks(signal),
    staleTime: 30_000,
    retry: 2,
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 10_000),
  });
  const visibleTasks = useMemo(
    () => (query.data ?? []).filter((task) => showCompleted || !task.completed),
    [query.data, showCompleted],
  );

  const navigate = useNavigate();

  function handleLogout() {
    sessionStorage.removeItem("taskboard-demo-auth");

    navigate("/login", { replace: true });
  }

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"open" | "completed" | "">("");

  const filteredTasks = useMemo(() => {
    return (query.data ?? []).filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        status === "" ||
        (status === "completed" ? task.completed : !task.completed);

      return matchesSearch && matchesStatus;
    });
  }, [query.data, search, status]);

  const pagination = usePagination(filteredTasks, {
    pageSize: 5,
  });

  const columns = useMemo<Column<Task>[]>(
    () => [
      {
        key: "title",
        header: "Task",
        render: (task) => (
          <span
            className={
              task.completed ? "line-through text-slate-400" : "font-medium"
            }
          >
            {task.title}
          </span>
        ),
      },
      {
        key: "completed",
        header: "Status",
        render: (task) => (
          <StatusBadge status={task.completed ? "completed" : "open"} />
        ),
      },
      {
        key: "description",
        header: "Details",
        render: (task) => task.description,
      },
    ],
    [],
  );

  return (
    <Profiler id="TaskDashboard" onRender={handleDashboardProfile}>
      <main className="mx-auto max-w-5xl p-6 md:p-10">
        <header className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
            Frontend reliability demo
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">TaskBoard</h1>
          <p className="mt-2 text-slate-600">
            A React dashboard with typed data, recoverable query states and
            accessible controls.
          </p>
          <button
            type="button"
            onClick={handleLogout}
            className="focus-ring rounded-lg border px-4 py-2"
          >
            Log out
          </button>
        </header>
        <section className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">Tasks</h2>
          <label className="flex items-center gap-2 text-sm">
            <input
              className="size-4 accent-blue-600"
              type="checkbox"
              checked={showCompleted}
              onChange={(e) => setShowCompleted(e.target.checked)}
            />{" "}
            Show completed
          </label>
        </section>
        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <SearchInput
            value={search}
            onChange={(value) => {
              setSearch(value);
              pagination.setPage(1);
            }}
          />

          <FilterSelect
            label="Task status"
            value={status}
            options={["open", "completed"]}
            onChange={(value) => {
              setStatus(value);
              pagination.setPage(1);
            }}
          />
        </div>
        {query.isPending ? (
          <p role="status" className="rounded-xl bg-slate-50 p-6">
            Loading tasks…
          </p>
        ) : query.isError ? (
          <section
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-5"
          >
            <h3 className="font-semibold">Couldn't load tasks</h3>
            <p className="my-2 text-sm">{query.error.message}</p>
            <button
              className="focus-ring rounded-lg bg-blue-700 px-4 py-2 text-white"
              onClick={() => void query.refetch()}
            >
              Retry
            </button>
          </section>
        ) : (
          <Profiler id="TaskTable" onRender={handleDashboardProfile}>
            <DataTable
              rows={pagination.paginatedItems}
              columns={[
                {
                  key: "title",
                  header: "Task",
                },
                {
                  key: "description",
                  header: "Details",
                },
                {
                  key: "completed",
                  header: "Status",
                  render: (task) => (
                    <StatusBadge
                      status={task.completed ? "completed" : "open"}
                    />
                  ),
                },
              ]}
            />

            <Pagination
              page={pagination.page}
              pageSize={pagination.pageSize}
              total={pagination.total}
              onPageChange={pagination.setPage}
            />
          </Profiler>
        )}
        <h1 className="text-3xl font-bold">TaskBoard</h1>

        <TaskList />
        <ErrorBoundary>
          <ErrorDemo />
        </ErrorBoundary>
        <p className="mt-6 text-xs text-slate-500">
          Demo data is local. Connect a real API before claiming production
          integration.
        </p>
      </main>
    </Profiler>
  );
}
