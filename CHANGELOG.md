# Changelog
## 0.2.13

### Bug Fixes 🐛

- (zod) Escape Zod 3 component references by @MathurAditya724 in [#71](https://github.com/standard-community/standard-openapi/pull/71)

### Internal Changes 🔧

- Avoid duplicate push and pull request previews by @MathurAditya724 in [#72](https://github.com/standard-community/standard-openapi/pull/72)

## 0.2.12

### Breaking Changes 🛠

- (types) Type a converted schema as a schema or a reference by @MichaelDeBoey in [#55](https://github.com/standard-community/standard-openapi/pull/55)

### New Features ✨

#### Schema

- Choose whether a schema's input or output is converted by @MichaelDeBoey in [#53](https://github.com/standard-community/standard-openapi/pull/53)
- Flatten nested unions and intersections by @MichaelDeBoey in [#44](https://github.com/standard-community/standard-openapi/pull/44)

### Bug Fixes 🐛

#### Schema

- Honor input and output selection for JSON converters by @MathurAditya724 in [#66](https://github.com/standard-community/standard-openapi/pull/66)
- Escape component names in references by @MichaelDeBoey in [#64](https://github.com/standard-community/standard-openapi/pull/64)
- Share unnamed definitions that refer to other ones by @MichaelDeBoey in [#61](https://github.com/standard-community/standard-openapi/pull/61)
- Give each unnamed definition its own component by @MichaelDeBoey in [#35](https://github.com/standard-community/standard-openapi/pull/35)
- Rewrite a draft-07 tuple to `prefixItems` by @MichaelDeBoey in [#59](https://github.com/standard-community/standard-openapi/pull/59)
- Name a component after a Zod 4 schema's `id` by @MichaelDeBoey in [#57](https://github.com/standard-community/standard-openapi/pull/57)
- Reuse the component of an unnamed recursive root converted again by @MichaelDeBoey in [#33](https://github.com/standard-community/standard-openapi/pull/33)
- Accept null alongside a nullable schema's other restrictions by @MichaelDeBoey in [#42](https://github.com/standard-community/standard-openapi/pull/42)
- Rewrite draft-07 dependencies to their 2020-12 keywords by @MichaelDeBoey in [#37](https://github.com/standard-community/standard-openapi/pull/37)

#### Valibot

- Describe a transforming pipe's input by default by @MichaelDeBoey in [#48](https://github.com/standard-community/standard-openapi/pull/48)
- Keep `ref` and `example` metadata alongside a caller's `overrideAction` by @MichaelDeBoey in [#46](https://github.com/standard-community/standard-openapi/pull/46)
- Convert the whole result, not only its piped actions by @MichaelDeBoey in [#43](https://github.com/standard-community/standard-openapi/pull/43)

### Internal Changes 🔧

- (deps) Update vulnerable development dependencies by @MathurAditya724 in [#62](https://github.com/standard-community/standard-openapi/pull/62)
- (schema) Copy a schema once before converting it by @MichaelDeBoey in [#52](https://github.com/standard-community/standard-openapi/pull/52)

## 0.2.11

### Bug Fixes 🐛

#### Schema

- Register unnamed recursive roots safely by @MathurAditya724 in [#29](https://github.com/standard-community/standard-openapi/pull/29)
- Convert references inside contentSchema by @MathurAditya724 in [#30](https://github.com/standard-community/standard-openapi/pull/30)

#### Other

- Keep a field's description beside its reference to a named schema by @MichaelDeBoey in [#26](https://github.com/standard-community/standard-openapi/pull/26)
- Convert schemas under every JSON Schema 2020-12 subschema keyword by @MichaelDeBoey in [#25](https://github.com/standard-community/standard-openapi/pull/25)
- Point recursive schema references at their component by @MichaelDeBoey in [#20](https://github.com/standard-community/standard-openapi/pull/20)
- Report zod-openapi's own errors instead of a missing dependency by @MichaelDeBoey in [#24](https://github.com/standard-community/standard-openapi/pull/24)
- Keep the keywords beside an internal reference by @MichaelDeBoey in [#21](https://github.com/standard-community/standard-openapi/pull/21)

### Documentation 📚

- Add Craft pull request guidance by @MathurAditya724 in [#28](https://github.com/standard-community/standard-openapi/pull/28)
- Clarify Zod v3 and v4 support by @MathurAditya724 in [#18](https://github.com/standard-community/standard-openapi/pull/18)

## 0.2.10

### New Features ✨

- Added support for sury and minor modifications by @MathurAditya724 in [1bcea2ae](https://github.com/standard-community/standard-openapi/commit/1bcea2ae83b11d4984a97aae61de1fa667148f2e)
- Added support for typebox by @MathurAditya724 in [e572220b](https://github.com/standard-community/standard-openapi/commit/e572220b7953f71898c1340a924bb82365958e18)
- Improved support for loadVendor by @MathurAditya724 in [7715add0](https://github.com/standard-community/standard-openapi/commit/7715add0eccbf2c5e1f5ec00c284927e15328e1d)

### Bug Fixes 🐛

- Preserve external $ref URLs instead of converting to local refs by @remorses in [#11](https://github.com/standard-community/standard-openapi/pull/11)
- Lift leftover $defs/definitions into components.schemas by @MathurAditya724 in [#14](https://github.com/standard-community/standard-openapi/pull/14)
- Resolved issue with nested refs by @MathurAditya724 in [#9](https://github.com/standard-community/standard-openapi/pull/9)
- Corrected effect validation's convertion by @MathurAditya724 in [#7](https://github.com/standard-community/standard-openapi/pull/7)
- Removed the $schema from valibot OpenAPI Schema by @MathurAditya724 in [1dfca397](https://github.com/standard-community/standard-openapi/commit/1dfca3975778e5e1dbd0ae6582ff51e2925ed3d6)
- Removed quansync by @MathurAditya724 in [f1168489](https://github.com/standard-community/standard-openapi/commit/f1168489f054dc66e4e9f94be3d367244ed1cc3d)

### Internal Changes 🔧

- (deps) Resolve Dependabot security alerts by @MathurAditya724 in [#16](https://github.com/standard-community/standard-openapi/pull/16)
- Add craft release system by @MathurAditya724 in [#15](https://github.com/standard-community/standard-openapi/pull/15)
- Added default for errorMode in valibot generation by @MathurAditya724 in [67138904](https://github.com/standard-community/standard-openapi/commit/67138904bcd18abaf4b9cb9efc8d1cf79e1a462b)
- Minor changes by @MathurAditya724 in [27b73ec9](https://github.com/standard-community/standard-openapi/commit/27b73ec9c093ff7e132d22868da3832756a29d8a)
- Updated lock file by @MathurAditya724 in [d00936b3](https://github.com/standard-community/standard-openapi/commit/d00936b328a24624c50831e3a962c2187e668c3c)
- Updated depns and test by @MathurAditya724 in [f20175a2](https://github.com/standard-community/standard-openapi/commit/f20175a2fb18fb413f3c7ab7d3413638b66a516d)
- Major improvements by @MathurAditya724 in [d40c39c4](https://github.com/standard-community/standard-openapi/commit/d40c39c4ff3d1c6ebbe9cc89121c8d86ab0d2529)
- Minor change by @MathurAditya724 in [8fe82c33](https://github.com/standard-community/standard-openapi/commit/8fe82c33ed69f88543ccc4f73e0b4bba27d16afd)
- Formatted code by @MathurAditya724 in [d4513f2c](https://github.com/standard-community/standard-openapi/commit/d4513f2c4b62158fddb622788617825e06e51acd)

### Other

- released v0.2.9 by @MathurAditya724 in [a884a43a](https://github.com/standard-community/standard-openapi/commit/a884a43acbb86a3440dab483e5d9f0ad22d5a3aa)
- released v0.2.8 by @MathurAditya724 in [0600db11](https://github.com/standard-community/standard-openapi/commit/0600db11fc8419b26d3d675e9084f1fa4088cfc4)
- released v0.2.7 by @MathurAditya724 in [60a807fc](https://github.com/standard-community/standard-openapi/commit/60a807fc7b0e7fc193e471ae4e98b330b1de1dee)
- released v0.2.6 by @MathurAditya724 in [692a10be](https://github.com/standard-community/standard-openapi/commit/692a10be7a533dc5b0097bfe8e924f48b62d46e9)
- released v0.2.4 by @MathurAditya724 in [085ec603](https://github.com/standard-community/standard-openapi/commit/085ec60360d086685c75ae60ff452ecd8bcb51e0)
- released v0.2.3 by @MathurAditya724 in [7766e639](https://github.com/standard-community/standard-openapi/commit/7766e63922483a829ee5edf45fa405d922d13608)
- released v0.2.2 by @MathurAditya724 in [d35a8c0b](https://github.com/standard-community/standard-openapi/commit/d35a8c0bc10f2cdf3cade49e13689d3b67116ca7)
- released v0.2.1 by @MathurAditya724 in [2f4bf29d](https://github.com/standard-community/standard-openapi/commit/2f4bf29d669c6a0a841cc1a002f83dcbfac525d8)

