import { writable, type Writable } from "svelte/store";

export function createDebugStore<T>(
  name: string,
  initialValue: T,
): Writable<T> {
  const store = writable<T>(initialValue);

  return {
    subscribe: store.subscribe,

    set(value: T) {
      console.group(`[Store Debug] ${name}`);
      console.log("New value:", value);
      console.log("Timestamp:", new Date().toISOString());
      console.trace("Update trace");
      console.groupEnd();

      store.set(value);
    },

    update(updater) {
      store.update((currentValue) => {
        const nextValue = updater(currentValue);

        console.group(`[Store Debug] ${name}`);
        console.log("Previous value:", currentValue);
        console.log("Next value:", nextValue);
        console.log("Timestamp:", new Date().toISOString());
        console.trace("Update trace");
        console.groupEnd();

        return nextValue;
      });
    },
  };
}
