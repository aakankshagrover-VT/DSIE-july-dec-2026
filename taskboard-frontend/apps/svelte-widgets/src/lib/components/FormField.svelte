<script lang="ts">
  import { focusOnError } from "../actions/focusOnError";

  export let label: string;
  export let value = "";
  export let required = false;

  $: hasError = required && value.trim().length === 0;
</script>

<div class="space-y-2">
  <label class="block font-medium">
    {label}
  </label>

  <input
    type="text"
    bind:value
    use:focusOnError={hasError}
    aria-invalid={hasError}
    aria-describedby={hasError ? "field-error" : undefined}
    class="ui-input"
  />

  {#if hasError}
    <p id="field-error" role="alert" class="text-sm text-red-600">
      {label} is required.
    </p>
  {/if}
</div>
