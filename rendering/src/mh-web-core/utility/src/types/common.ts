/**
 * Common types used across the application
 */

export type Status = "idle" | "loading" | "success" | "error";

export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

export type SortOrder = "asc" | "desc";

export interface SortParams {
  field: string;
  order: SortOrder;
}
