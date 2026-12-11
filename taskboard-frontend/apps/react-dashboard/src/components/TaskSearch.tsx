import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { apiGet } from "../lib/api/client";

interface SearchTask {
  id: number;
  title: string;
  completed: boolean;
  userId: number;
}

export default function TaskSearch() {
  const [search, setSearch] = useState("");

  const query = useQuery({
    queryKey: ["task-search", search],

    enabled: search.trim().length >= 2,

    queryFn: async ({ signal }) => {
      const tasks = await apiGet<SearchTask[]>("/todos", signal);

      return tasks.filter((task) =>
        task.title.toLowerCase().includes(search.toLowerCase()),
      );
    },

    staleTime: 30 * 1000,
  });

  return (
    <section className="space-y-3">
      <label htmlFor="task-search" className="block font-medium">
        Search tasks
      </label>

      <input
        id="task-search"
        className="ui-input"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search tasks..."
      />

      {query.isFetching && <p role="status">Searching...</p>}

      {query.isError && (
        <p role="alert">
          Search failed: {query.error.message}
          <button type="button" onClick={() => query.refetch()}>
            Retry
          </button>
        </p>
      )}

      {query.data?.map((task) => (
        <p key={task.id}>{task.title}</p>
      ))}

      {query.isSuccess && query.data.length === 0 && (
        <p>No matching tasks found.</p>
      )}
    </section>
  );
}
