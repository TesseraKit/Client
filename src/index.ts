/**
 * @module index
 * @description @tesserakit/client — Effect-based entity client for TesseraKit APIs.
 *
 * @example
 * ```ts
 * import { createEntityClient } from "@tesserakit/client";
 * import { Effect } from "effect";
 *
 * const client = createEntityClient({ baseUrl: "/api", entity: "persons" });
 *
 * // In an Effect pipeline:
 * const program = Effect.gen(function* () {
 *   const descriptor = yield* client.getDescriptor();
 *   const { data } = yield* client.findMany({ limit: 50 });
 *   return { descriptor, data };
 * });
 *
 * // Or run directly:
 * const { data } = await Effect.runPromise(client.findMany());
 * ```
 */

export { createEntityClient } from "./client/entity-client";
export type {
  EntityClientConfig,
  FindManyOptions,
  PaginatedResult,
} from "./types";
export type {
  EntityViewDescriptor,
  ColumnDescriptor,
} from "./descriptor-types";
