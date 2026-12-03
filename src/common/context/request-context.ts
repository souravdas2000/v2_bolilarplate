import { AsyncLocalStorage } from "async_hooks";

/** Who performed an action, as known for the current request. */
export interface RequestActor {
  id: string;
  role?: string;
}

/**
 * Per-request values that code deep inside services needs without passing
 * them through every method (correlation ID, client info, authenticated user).
 */
export interface RequestContextStore {
  correlationId: string;
  ip?: string;
  userAgent?: string;
  /** Set by RequestContextInterceptor once the auth guards have run. */
  actor?: RequestActor;
}

const storage = new AsyncLocalStorage<RequestContextStore>();

export const RequestContext = {
  /** Runs `fn` with `store` as the context of everything it calls. */
  run<T>(store: RequestContextStore, fn: () => T): T {
    return storage.run(store, fn);
  },

  /** Current request context, or undefined outside an HTTP request (jobs, workers). */
  get(): RequestContextStore | undefined {
    return storage.getStore();
  },

  setActor(actor: RequestActor): void {
    const store = storage.getStore();
    if (store) store.actor = actor;
  },
};
