<script lang="ts">
  export let title = "Widget";
</script>

<section class="rounded-xl border border-slate-200 bg-white shadow-sm">
  <header class="flex items-center justify-between border-b p-4">
    <div>
      <slot name="header">
        <h2 class="text-lg font-semibold">{title}</h2>
      </slot>
    </div>

    <div>
      <slot name="actions" />
    </div>
  </header>

  <div class="p-4">
    <slot />
  </div>

  <footer class="border-t p-4 text-sm text-slate-500">
    <slot name="footer">TaskBoard Widget</slot>
  </footer>
</section>
