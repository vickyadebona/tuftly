/**
 * The order of events when syncing starts. Load the saved copy first and only then push, so a
 * device that has nothing yet can never overwrite saved progress because a load failed.
 */
export interface SyncSteps<T> {
  /** Read the saved copy. `null` data means nothing is saved yet; `error` means we don't know. */
  load: () => Promise<{ data: T | null; error: unknown }>;
  /** Merge the saved copy into this device. */
  apply: (data: T | null) => void;
  /** Reject (or throw) when the save fails, so the sync loop can retry with backoff. */
  push: () => Promise<void>;
  /** Call `onChange` whenever this device's data changes. Returns an unsubscribe. */
  watch: (onChange: () => void) => () => void;
  /** Called after each push attempt: true when it landed, false when it failed. */
  onPushStatus?: (ok: boolean) => void;
}

export function startSync<T>(
  steps: SyncSteps<T>,
  { retryMs = 10_000, debounceMs = 1500, maxBackoffMs = 60_000 } = {},
): () => void {
  let stopped = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let unwatch: (() => void) | undefined;
  let pushFailures = 0;
  let pushing = false;
  let pending = false;

  function schedulePush(delay = debounceMs) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      void runPush();
    }, delay);
  }

  async function runPush() {
    if (stopped) return;
    if (pushing) {
      pending = true;
      return;
    }
    pushing = true;
    try {
      await steps.push();
      if (stopped) return;
      pushFailures = 0;
      steps.onPushStatus?.(true);
    } catch {
      if (stopped) return;
      pushFailures++;
      steps.onPushStatus?.(false);
      const backoff = Math.min(retryMs * 2 ** (pushFailures - 1), maxBackoffMs);
      schedulePush(backoff);
    } finally {
      pushing = false;
      if (pending && !stopped) {
        pending = false;
        schedulePush(debounceMs);
      }
    }
  }

  async function start() {
    // A thrown request (offline) is treated like a returned error.
    const { data, error } = await steps.load().catch((e: unknown) => ({ data: null, error: e ?? true }));
    if (stopped) return;
    if (error) {
      timer = setTimeout(start, retryMs);
      return;
    }
    steps.apply(data);
    unwatch = steps.watch(() => schedulePush());
    await runPush();
  }

  start();
  return () => {
    stopped = true;
    clearTimeout(timer);
    unwatch?.();
  };
}
