import { useState } from "react";

export default function ErrorDemo() {
  const [shouldCrash, setShouldCrash] = useState(false);

  if (shouldCrash) {
    throw new Error("TaskBoard simulated render failure");
  }

  return (
    <section className="mt-8 rounded-xl border border-red-200 p-5">
      <h2 className="text-lg font-semibold">Error Boundary Testing</h2>

      <p className="my-3 text-sm text-gray-600">
        Trigger a controlled rendering failure to test recovery.
      </p>

      <button
        type="button"
        onClick={() => setShouldCrash(true)}
        className="rounded-lg bg-red-600 px-4 py-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
      >
        Simulate Application Error
      </button>
    </section>
  );
}
