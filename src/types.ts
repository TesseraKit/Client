/**
 * @module types
 * @description Types for @tesserakit/client.
 */

export type {
  EntityViewDescriptor,
  ColumnDescriptor,
} from "./descriptor-types";

/** Configuration for createEntityClient */
export interface EntityClientConfig {
  /** Base URL of the TesseraKit API, e.g. "/api" or "http://localhost:3000/api" */
  readonly baseUrl: string;
  /** Plural entity name as registered on the server, e.g. "persons" */
  readonly entity: string;
}

/** Pagination parameters for findMany */
export interface FindManyOptions {
  readonly limit?: number;
  readonly offset?: number;
  readonly sortBy?: string;
  readonly sortDirection?: "asc" | "desc";
}

/** Standard paginated response shape */
export interface PaginatedResult<T> {
  readonly data: readonly T[];
  readonly meta: {
    readonly total: number;
    readonly limit: number;
    readonly offset: number;
    readonly hasMore: boolean;
    readonly totalPages: number;
    readonly currentPage: number;
  };
}
