import type { ZodTypeAny } from "zod/v3";
import type { $ZodType } from "zod/v4/core";
import getDefaultToOpenAPISchemaFn from "./default.js";
import { mapReferences } from "./references.js";
import {
  componentReference,
  errorMessageWrapper,
  type SchemaOrReference,
  type ToOpenAPISchemaFn,
} from "./utils.js";

export default function getToOpenAPISchemaFn(): ToOpenAPISchemaFn {
  return async (schema, context) => {
    // https://zod.dev/library-authors?id=how-to-support-zod-and-zod-mini-simultaneously#how-to-support-zod-3-and-zod-4-simultaneously
    if ("_zod" in (schema as $ZodType | ZodTypeAny)) {
      return getDefaultToOpenAPISchemaFn()(schema, {
        components: context.components,
        options: { io: context.io ?? "input", ...context.options },
      });
    }

    const { createSchema } = await import("zod-openapi").catch(() => {
      throw new Error(
        errorMessageWrapper(`Missing dependencies "zod-openapi v4".`),
      );
    });

    const { schema: _schema, components } = createSchema(
      // @ts-expect-error
      schema,
      { schemaType: context.io ?? "input", ...context.options },
    );

    if (!components) {
      return _schema as SchemaOrReference;
    }

    // zod-openapi v4 writes component names into references without escaping
    // JSON Pointer tokens. Match the whole raw reference before escaping so
    // names like `Pet/` and `Pet~1` stay distinct.
    const references = new Map(
      Object.keys(components).map((name) => [
        `#/components/schemas/${name}`,
        componentReference(name),
      ]),
    );
    const escaped = (value: unknown) =>
      mapReferences(value, (ref) => references.get(ref) ?? ref);

    context.components.schemas = {
      ...context.components.schemas,
      ...Object.fromEntries(
        Object.entries(components).map(([name, component]) => [
          name,
          escaped(component) as SchemaOrReference,
        ]),
      ),
    };

    return escaped(_schema) as SchemaOrReference;
  };
}
