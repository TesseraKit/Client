/**
 * @module descriptor-types
 * @description Minimal descriptor types (mirrors @tesserakit/core/schema UI types).
 * Kept as a separate file so they can be re-exported from types.ts cleanly.
 */

export type ColumnFormatter =
  | "text"
  | "date"
  | "boolean"
  | "number"
  | "badge"
  | "currency";

export interface ColumnDescriptor {
  readonly field: string;
  readonly label: string;
  readonly sortable: boolean;
  readonly filterable: boolean;
  readonly hidden: boolean;
  readonly formatter: ColumnFormatter;
}

export interface EntityViewDescriptor {
  readonly entity: string;
  readonly availableViews: "table"[];
  readonly views: {
    readonly table: {
      readonly view: "table";
      readonly columns: ColumnDescriptor[];
    };
  };
}
