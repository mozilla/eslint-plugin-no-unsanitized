# Customization

## Variable Tracing

The plugin allows a limit back-tracing of variables.
This will be used to check code like here:

```js
const greeting_template = `<p>Hello World!</p>`;
// ... lots of other code in between ...
someElement.innerHTML = greeting_template;
```

Currently, backtracing will only allow const and let variables that contain string literals only.
Further assignments to these variables will also be checked for validation.

**Backtracing can be disabled by setting the boolean
option `variableTracing` to `false`.**

Both values are supported and tested in CI.

## Customization Examples

You can customize the way this rule works in various ways.

- Add to the list of properties or functions to be checked for potentially
  dangers variable input
- Add to the list of allowed escaping functions to mitigate security concerns
- Besides adding to the list, you may override the defaults and provide an exhaustive list yourself

### Disallow the `html` function by specifically checking input for the first function parameter

```json
{
    "rules": {
        "no-unsanitized/method": [
            "error",
            {},
            {
                "html": {
                    "properties": [0]
                }
            }
        ]
    }
}
```

## Advanced configuration

```js
import nounsanitized from "eslint-plugin-no-unsanitized";

export default [
    nounsanitized.configs.recommended,
    {
        rules: {
            "no-unsanitized/method": [
                "error",
                {
                    defaultDisable: true,
                    escape: {
                        taggedTemplates: ["safeHTML"],
                    },
                },
                {
                    html: {
                        properties: [0],
                        objectMatches: ["^renderer$"],
                    },
                },
            ],
        },
    },
];
```

### Allow innerHTML when assignment happens through third-party sanitization library (DOMPurify)

**DOMPurify:**

Allow `DOMPurify.sanitize` method:

```html
<script>
    document.querySelector("p").innerHTML = DOMPurify.sanitize(unsafeHTML);
</script>
```

Configuration:

```js
import nounsanitized from "eslint-plugin-no-unsanitized";

const options = { escape: { methods: ["DOMPurify.sanitize"] } };

export default [
    nounsanitized.configs.recommended,
    {
        rules: {
            "no-unsanitized/method": ["error", options],
            "no-unsanitized/property": ["error", options],
        },
    },
];
```

### Override list of escaping functions for property assignments only

TBD

#### More

- See [our rule schema definition](https://github.com/mozilla/eslint-plugin-no-unsanitized/blob/main/SCHEMA.md).
