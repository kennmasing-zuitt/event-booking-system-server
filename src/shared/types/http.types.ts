// src/types/http.ts
import type { Request } from 'express';
export type BodyRequest<T> = Request<Request['params'], unknown, T>;
