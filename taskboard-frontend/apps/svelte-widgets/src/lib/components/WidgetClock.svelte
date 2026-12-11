<script lang="ts">
  import { onMount } from "svelte";

  let currentTime = new Date();
  let tickCount = 0;

  onMount(() => {
    console.info("[WidgetClock] Mounted");

    const interval = window.setInterval(() => {
      currentTime = new Date();
      tickCount += 1;
    }, 1000);

    return () => {
      window.clearInterval(interval);
      console.info("[WidgetClock] Cleanup completed");
    };
  });
</script>

<div class="rounded-xl border p-4">
  <h3 class="font-semibold">Live Widget Clock</h3>

  <p class="mt-2 text-2xl font-bold">
    {currentTime.toLocaleTimeString()}
  </p>

  <p class="text-sm text-slate-500">
    Updates: {tickCount}
  </p>
</div>
