/**
 * @module client/entity-client
 * @description Factory for a fully-typed, Effect-based CRUD client for a
 * TesseraKit entity REST API.
 *
 * Works in the browser, Bun, and Node — any environment with a global `fetch`.
 *
 * @example
 * ```ts
 * import { createEntityClient } from "@tesserakit/client";
 * import { Effect } from "effect";
 *
 * const client = createEntityClient<Person>({ baseUrl: "/api", entity: "persons" });
 *
 * const persons = await Effect.runPromise(
 *   Effect.map(client.findMany(), r => r.data)
 * );
 * ```
 */

import { Effect } from "effect";
import type {
  EntityClientConfig,
  FindManyOptions,
  PaginatedResult,
} from "../types";
import type { EntityViewDescriptor } from "../descriptor-types";

const json = <T>(res: Response): Promise<T> => {
  if (!res.ok) {
    return res
      .json()
      .then((body) =>
        Promise.reject(
          new Error(
            (body as { message?: string }).message ?? `HTTP ${res.status}`,
          ),
        ),
      );
  }
  return res.json() as Promise<T>;
};

/**
 * Creates a typed CRUD client for a TesseraKit entity.
 *
 * All methods return `Effect<T, Error>` so callers can compose them with
 * other Effects or run them with `Effect.runPromise`.
 */
export const createEntityClient = <TEntity extends Record<string, unknown>>(
  config: EntityClientConfig,
) => {
  const { baseUrl, entity } = config;
  const entityUrl = `${baseUrl}/${entity}`;
  const viewUrl = `${baseUrl}/view/${entity}`;

  return {
    /**
     * Fetches the entity's view descriptor (column definitions, formatters, etc.)
     * from `GET <baseUrl>/view/<entity>`.
     */
    getDescriptor: (): Effect.Effect<EntityViewDescriptor, Error> =>
      Effect.tryPromise({
        try: () => fetch(viewUrl).then((r) => json<EntityViewDescriptor>(r)),
        catch: (e) => new Error(String(e)),
      }),

    /**
     * Returns a paginated list of entities.
     * Maps to `GET <baseUrl>/<entity>?limit=...&offset=...`
     */
    findMany: (
      opts?: FindManyOptions,
    ): Effect.Effect<PaginatedResult<TEntity>, Error> =>
      Effect.tryPromise({
        try: () => {
          const url = new URL(
            entityUrl,
            globalThis.location?.href ?? "http://localhost",
          );
          if (opts?.limit !== undefined)
            url.searchParams.set("limit", String(opts.limit));
          if (opts?.offset !== undefined)
            url.searchParams.set("offset", String(opts.offset));
          if (opts?.sortBy) url.searchParams.set("sortBy", opts.sortBy);
          if (opts?.sortDirection)
            url.searchParams.set("sortDirection", opts.sortDirection);
          return fetch(url.toString()).then((r) =>
            json<PaginatedResult<TEntity>>(r),
          );
        },
        catch: (e) => new Error(String(e)),
      }),

    /**
     * Fetches a single entity by ID.
     * Maps to `GET <baseUrl>/<entity>/:id`
     */
    findById: (id: string): Effect.Effect<TEntity, Error> =>
      Effect.tryPromise({
        try: () => fetch(`${entityUrl}/${id}`).then((r) => json<TEntity>(r)),
        catch: (e) => new Error(String(e)),
      }),

    /**
     * Creates a new entity.
     * Maps to `POST <baseUrl>/<entity>`
     */
    create: (input: Partial<TEntity>): Effect.Effect<TEntity, Error> =>
      Effect.tryPromise({
        try: () =>
          fetch(entityUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(input),
          }).then((r) => json<TEntity>(r)),
        catch: (e) => new Error(String(e)),
      }),

    /**
     * Partially updates an entity by ID.
     * Maps to `PATCH <baseUrl>/<entity>/:id`
     */
    update: (
      id: string,
      input: Partial<TEntity>,
    ): Effect.Effect<TEntity, Error> =>
      Effect.tryPromise({
        try: () =>
          fetch(`${entityUrl}/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(input),
          }).then((r) => json<TEntity>(r)),
        catch: (e) => new Error(String(e)),
      }),

    /**
     * Deletes an entity by ID.
     * Maps to `DELETE <baseUrl>/<entity>/:id`
     */
    delete: (id: string): Effect.Effect<void, Error> =>
      Effect.tryPromise({
        try: () =>
          fetch(`${entityUrl}/${id}`, { method: "DELETE" }).then((r) => {
            if (!r.ok)
              return r
                .json()
                .then((b) =>
                  Promise.reject(
                    new Error(
                      (b as { message?: string }).message ?? `HTTP ${r.status}`,
                    ),
                  ),
                );
          }),
        catch: (e) => new Error(String(e)),
      }),
  };
};
