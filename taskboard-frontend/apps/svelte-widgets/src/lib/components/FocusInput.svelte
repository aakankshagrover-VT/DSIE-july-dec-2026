<script lang="ts">
  import { focusAndValidate } from '$lib/actions/focusAndValidate';
  let value = $state('');
</script>
<label class="block text-sm font-medium">Quick note
  <input class="mt-2 w-full rounded-lg border border-slate-300 p-2 focus-ring" bind:value use:focusAndValidate={{ required: true }} placeholder="Enter a note" />
</label>
