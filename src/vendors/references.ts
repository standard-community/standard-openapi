import type { OpenAPIV3_1 } from "openapi-types";

/** Keywords whose value is a schema, or an array or a map of schemas. */
const subschemaKeywords = [
  "properties",
  "additionalProperties",
  "items",
  "prefixItems",
  "additionalItems",
  "allOf",
  "anyOf",
  "oneOf",
  "not",
  "if",
  "then",
  "else",
  "definitions",
  "$defs",
  "patternProperties",
  "dependentSchemas",
  "propertyNames",
  "contains",
  "contentSchema",
  "unevaluatedProperties",
  "unevaluatedItems",
] as const;

const schemaMapKeywords = new Set<string>([
  "$defs",
  "definitions",
  "dependentSchemas",
  "patternProperties",
  "properties",
]);

/**
 * `schema` with each of its direct subschemas replaced by what `map` returns
 * for it, visited in keyword order. Every other keyword, such as `const` or
 * `examples`, holds data rather than schemas, and is left as it is.
 */
export const mapSubschemas = (
  schema: Record<string, any>,
  map: (subschema: any) => unknown,
) => ({
  ...schema,
  ...Object.fromEntries(
    subschemaKeywords
      .filter(
        (keyword) => schema[keyword] && typeof schema[keyword] === "object",
      )
      .map((keyword) => {
        const value = schema[keyword];
        if (schemaMapKeywords.has(keyword)) {
          return [
            keyword,
            Object.fromEntries(
              Object.entries(value).map(([key, entry]) => [key, map(entry)]),
            ),
          ];
        }
        return [keyword, Array.isArray(value) ? value.map(map) : map(value)];
      }),
  ),
});

/**
 * `schema` with each of its references replaced by what `map` returns for it.
 * Only subschemas are visited, so data that looks like a reference, in a
 * `const` say, still tells two schemas apart.
 */
export const mapReferences = (
  schema: unknown,
  map: (ref: string) => string,
): unknown => {
  if (typeof schema !== "object" || schema === null) {
    return schema;
  }

  const { $ref } = schema as OpenAPIV3_1.ReferenceObject;
  return mapSubschemas(
    typeof $ref === "string" ? { ...schema, $ref: map($ref) } : schema,
    (subschema) => mapReferences(subschema, map),
  );
};
