# method

The _method_ rule in _eslint-plugin-no-unsanitized_ perform basic security
checks for function calls. The idea of these checks is to ensure that certain insecure
coding patterns are avoided in your codebase. We encourage developers
to use HTML sanitizers or escapers to mitigate those insecure patterns.

## Unsafe call to insertAdjacentHTML, createContextualFragment, document.write or document.writeln

This error message suggests that you are using an unsafe coding
pattern. Please do not simply call functions like `insertAdjacentHTML` or
`createContextualFragment` with a variable parameter, as this might cause
Cross-Site Scripting (XSS) vulnerabilities. `Range.createContextualFragment()`
parses its argument as HTML, just like `insertAdjacentHTML()`. We encourage you
to construct DOM nodes with text and attributes (e.g., `textContent`,
`classList`) instead. Where HTML must be parsed from a string, prefer
`Element.setHTML()` or `Document.parseHTML()`: both sanitize by default.

When using a TypeScript parser, calls wrapped in an `as` assertion are checked
in the same way as direct calls:

```ts
(document.write as (html: string) => void)(input.value); // Disallowed.
(document.write as (html: string) => void)("static text"); // Allowed.
```

### Further Reading

- Advanced guidance on [Fixing rule violations](fixing-violations.md)
- This rule has some [customization](customization.md) options that allow you
  to add or remove functions that should not be called
