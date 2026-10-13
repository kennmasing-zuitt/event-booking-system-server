import { AsyncLocalStorage } from "node:async_hooks";

interface RequestStore {
    requestId: string;
}

export const requestContext = new AsyncLocalStorage<RequestStore>();

// Convenience helper for anywhere that needs the current ID
export const getRequestId = (): string | undefined =>
    requestContext.getStore()?.requestId;
