import type { Action } from "svelte/action";

export const focusOnError: Action<HTMLElement, boolean> = (
  node,
  enabled = false,
) => {
  function update(enabled: boolean) {
    if (enabled) {
      node.focus();
    }
  }

  update(enabled);

  return {
    update,
  };
};
