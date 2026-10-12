import type { Router } from "express";

export type ApiVersion = "v1" | "v2";

export interface AppModule {
    name: string;
    basePath: string;
    routers: Partial<Record<ApiVersion, Router>>;
}
