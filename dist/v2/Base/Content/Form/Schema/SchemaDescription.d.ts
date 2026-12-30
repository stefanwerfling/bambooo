/**
 * Schema description as vts `Schema.describe()` returns it (JSON):
 * object {items: Record}, object2 {key, value}, array {items}, enum {values: Record<value, {description: key}>}
 * or {values: []}, or {values: []}, equal {value}, string, number, boolean, null, unknown, date, regExp …;
 * `optional: true` on an optional object item.
 */
export type SchemaDescription = {
    type?: string;
    description?: string;
    optional?: boolean;
    items?: Record<string, SchemaDescription> | SchemaDescription;
    values?: Record<string, SchemaDescription> | SchemaDescription[];
    key?: SchemaDescription;
    value?: unknown;
};
