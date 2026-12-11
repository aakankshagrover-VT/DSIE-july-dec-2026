<script lang="ts">
  import WidgetPanel from "$lib/components/WidgetPanel.svelte";
  import WidgetSection from "$lib/components/WidgetSection.svelte";
  import WidgetClock from "$lib/components/WidgetClock.svelte";
  import FormField from "$lib/components/FormField.svelte";

  import { taskStore, toggleTask } from "$lib/stores/taskStore";

  let taskTitle = "";
  let showClock = true;

  function addTask() {
    if (!taskTitle.trim()) return;

    taskStore.update((tasks) => [
      ...tasks,
      {
        id: Math.max(0, ...tasks.map((task) => task.id)) + 1,
        title: taskTitle.trim(),
        completed: false,
      },
    ]);

    taskTitle = "";
  }
</script>

<svelte:head>
  <title>TaskBoard Svelte Widgets</title>
  <meta name="description" content="Reusable SvelteKit widget demonstration" />
</svelte:head>

<main class="min-h-screen bg-slate-50 p-8">
  <div class="mx-auto max-w-6xl space-y-8">
    <header>
      <p class="font-semibold text-blue-700">FRONTEND RELIABILITY DEMO</p>

      <h1 class="mt-2 text-3xl font-bold text-slate-900">SvelteKit Widgets</h1>

      <p class="mt-2 text-slate-600">
        Reusable components, lifecycle cleanup and store diagnostics.
      </p>
    </header>

    <WidgetSection heading="Dashboard Widgets">
      <svelte:fragment slot="title">
        <h2 class="text-2xl font-bold">Widget Dashboard</h2>
      </svelte:fragment>

      <svelte:fragment slot="toolbar">
        <span
          class="rounded-full bg-green-100 px-3 py-1 text-sm text-green-800"
        >
          Operational
        </span>
      </svelte:fragment>

      <WidgetPanel title="Task Management">
        <svelte:fragment slot="actions">
          <span class="text-sm text-blue-700">Live Store</span>
        </svelte:fragment>

        <div class="space-y-3">
          {#each $taskStore as task (task.id)}
            <label class="flex items-center gap-3 rounded-lg border p-3">
              <input
                type="checkbox"
                checked={task.completed}
                on:change={() => toggleTask(task.id)}
              />

              <span class:line-through={task.completed}>
                {task.title}
              </span>
            </label>
          {/each}
        </div>

        <svelte:fragment slot="footer">
          {$taskStore.filter((task) => task.completed).length}
          of {$taskStore.length} tasks completed
        </svelte:fragment>
      </WidgetPanel>

      <WidgetPanel title="Create Task">
        <form on:submit|preventDefault={addTask} class="space-y-4">
          <FormField label="Task title" bind:value={taskTitle} required />

          <button type="submit" class="ui-button"> Add task </button>
        </form>
      </WidgetPanel>

      {#if showClock}
        <WidgetPanel title="System Clock">
          <WidgetClock />

          <svelte:fragment slot="footer">
            Lifecycle cleanup enabled
          </svelte:fragment>
        </WidgetPanel>
      {/if}

      <WidgetPanel title="Lifecycle Controls">
        <button
          type="button"
          on:click={() => (showClock = !showClock)}
          class="ui-button"
        >
          {showClock ? "Unmount clock" : "Mount clock"}
        </button>
      </WidgetPanel>
    </WidgetSection>
  </div>
</main>
