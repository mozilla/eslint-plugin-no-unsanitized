const assert = require("node:assert/strict");
const { ESLint } = require("eslint");
const { describe, it } = require("mocha");
const plugin = require("..");

const eslint = new ESLint({
    overrideConfigFile: true,
    overrideConfig: [
        plugin.configs.recommended,
        {
            files: ["**/*.jsx"],
            languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
        },
    ],
});

describe("recommended config", () => {
    it("reports both rules through the package entry point", async () => {
        const [result] = await eslint.lintText(
            "element.innerHTML = content;\nwindow.document.write(content);"
        );

        assert.deepEqual(
            result.messages.map(({ ruleId, severity, message }) => ({
                ruleId,
                severity,
                message,
            })),
            [
                {
                    ruleId: "no-unsanitized/property",
                    severity: 2,
                    message: "Unsafe assignment to innerHTML",
                },
                {
                    ruleId: "no-unsanitized/method",
                    severity: 2,
                    message:
                        "Unsafe call to window.document.write for argument 0",
                },
            ]
        );
    });

    it("traces static HTML variables that are also referenced in JSX", async () => {
        const [result] = await eslint.lintText(
            `const Html = "<p>Preview</p>";
const preview = <Html />;
element.innerHTML = Html;
document.write(Html);`,
            { filePath: "preview.jsx" }
        );

        assert.deepEqual(result.messages, []);
    });
});
