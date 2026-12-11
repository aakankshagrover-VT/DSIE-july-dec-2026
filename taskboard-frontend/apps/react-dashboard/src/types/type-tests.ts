import type { Task, TaskStatus } from "./contracts";
import type { Column } from "../components/DataTable";

// Validation 1: valid Task
const validTask: Task = {
  id: "1",
  title: "Review dashboard",
  description: "Review accessibility",
  completed: false,
  status: "open",
};

// Validation 2: invalid status must fail
// @ts-expect-error Invalid task status
const invalidStatus: TaskStatus = "pending";

// Validation 3: required ID must exist
// @ts-expect-error Missing required id
const invalidTask: Task = {
  title: "Test",
  description: "Test",
  completed: false,
  status: "open",
};

// Validation 4: valid column
const validColumn: Column<Task> = {
  key: "title",
  header: "Task",
};

// Validation 5: invalid column key must fail
const invalidColumn: Column<Task> = {
  // @ts-expect-error Unknown Task property
  key: "priority",
  header: "Priority",
};

void validTask;
void invalidStatus;
void invalidTask;
void validColumn;
void invalidColumn;
