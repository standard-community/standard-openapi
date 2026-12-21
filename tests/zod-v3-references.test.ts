import { expect, it } from "vitest";
import z from "zod";
import "zod-openapi/extend";
import { toOpenAPISchema } from "~/index.js";

it.each([
  ["Pet", "Pet"],
  ["pets/Pet", "pets~1Pet"],
  ["Pet~Tag", "Pet~0Tag"],
  ["Pet~1Tag", "Pet~01Tag"],
  ["Pet~0Tag", "Pet~00Tag"],
  ["Pet~01Tag", "Pet~001Tag"],
])(
  "escapes the reference to %s without renaming its component",
  async (name, token) => {
    const Pet = z.object({ name: z.string() }).openapi({ ref: name });
    const result = await toOpenAPISchema(Pet);
    expect(result.schema).toEqual({ $ref: `#/components/schemas/${token}` });
    expect(result.components?.schemas?.[name]).toMatchObject({
      type: "object",
      properties: { name: { type: "string" } },
    });
  },
);

it("keeps distinct names whose raw and escaped tokens overlap", async () => {
  const Slash = z.string().openapi({ ref: "Pet/" });
  const Tilde = z.number().openapi({ ref: "Pet~1" });
  const result = await toOpenAPISchema(
    z.object({ slash: Slash, tilde: Tilde }),
  );
  expect(result.schema).toMatchObject({
    properties: {
      slash: { $ref: "#/components/schemas/Pet~1" },
      tilde: { $ref: "#/components/schemas/Pet~01" },
    },
  });
  expect(result.components?.schemas?.["Pet/"]).toEqual({ type: "string" });
  expect(result.components?.schemas?.["Pet~1"]).toEqual({ type: "number" });
});

it("escapes recursive references and leaves example payloads untouched", async () => {
  const example = { $ref: "#/components/schemas/Tree~1" };
  const Tree: z.ZodType = z
    .lazy(() => z.object({ name: z.string(), children: z.array(Tree) }))
    .openapi({ ref: "Tree~1", example });
  const result = await toOpenAPISchema(Tree);
  expect(result.schema).toEqual({ $ref: "#/components/schemas/Tree~01" });
  expect(result.components?.schemas?.["Tree~1"]).toMatchObject({
    properties: {
      children: { items: { $ref: "#/components/schemas/Tree~01" } },
    },
    example,
  });
  expect(example.$ref).toBe("#/components/schemas/Tree~1");
});
