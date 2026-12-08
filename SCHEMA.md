## Schema

After the severity, each rule accepts two optional objects. The first sets
options shared by that rule's checks, and the second sets overrides keyed by
method or property name. Pass `{}` as the first object to supply only overrides.

For `method`, `objectMatches` and `properties` can be set in either object.
Omitting `objectMatches` keeps the check's default receiver filter, if any.
An empty `objectMatches` array disables the check for that method.

```js
import nounsanitized from "eslint-plugin-no-unsanitized";

export default [
    nounsanitized.configs.recommended,
    {
        rules: {
            "no-unsanitized/method": [
                "error",
                {
                    // Skip the built-in checks and use the explicitly configured methods.
                    defaultDisable: true,
                    variableTracing: false,
                    escape: {
                        taggedTemplates: ["safeHTML"],
                        methods: ["DOMPurify.sanitize"],
                    },
                },
                {
                    html: {
                        // Only check calls whose receiver matches this pattern.
                        objectMatches: ["^renderer$"],
                        // Zero-based argument positions to check.
                        properties: [0],
                    },
                },
            ],
            "no-unsanitized/property": [
                "error",
                {},
                {
                    innerHTML: {
                        escape: { methods: ["DOMPurify.sanitize"] },
                    },
                },
            ],
        },
    },
];
```
