<script lang="ts">
  export let heading = "Section";
</script>

<section class="space-y-4">
  <div class="flex items-center justify-between gap-4">
    <div>
      <slot name="title">
        <h2 class="text-xl font-bold">{heading}</h2>
      </slot>
    </div>

    <div>
      <slot name="toolbar" />
    </div>
  </div>

  <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
    <slot />
  </div>

  <div>
    <slot name="bottom" />
  </div>
</section>
