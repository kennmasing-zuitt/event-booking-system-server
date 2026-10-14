export const API_BASE = '/api';
export const API_VERSIONS = ['v1', 'v2'] as const;
export type ApiVersion = (typeof API_VERSIONS)[number];

export const versionPrefix = (v: ApiVersion) => `${API_BASE}/${v}`;
