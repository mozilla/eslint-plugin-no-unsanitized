"use strict";

/**
 * Parser: fantasy-valueless-operand
 * Source code: x.insertAdjacentHTML("beforebegin", "a" + ∅);
 *
 * A BinaryExpression without a right operand, nested inside a method argument.
 * `allowedExpression` receives `null` while recursing and must flag it so
 * that checkMethod reports an unexpected shape instead of crashing.
 */

/**
 * Creates a node on line 1 with matching loc/range information.
 *
 * @param {string} type Node type
 * @param {number} start Start offset
 * @param {number} end End offset
 * @param {object} props Additional node properties
 * @returns {object} AST node
 */
function node(type, start, end, props) {
    return {
        type,
        start,
        end,
        range: [start, end],
        loc: {
            start: { line: 1, column: start },
            end: { line: 1, column: end },
        },
        ...props,
    };
}

exports.parse = () =>
    node("Program", 0, 45, {
        sourceType: "module",
        comments: [],
        tokens: [],
        body: [
            node("ExpressionStatement", 0, 45, {
                expression: node("CallExpression", 0, 44, {
                    callee: node("MemberExpression", 0, 20, {
                        object: node("Identifier", 0, 1, { name: "x" }),
                        property: node("Identifier", 2, 20, {
                            name: "insertAdjacentHTML",
                        }),
                        computed: false,
                        optional: false,
                    }),
                    arguments: [
                        node("Literal", 21, 34, {
                            value: "beforebegin",
                            raw: '"beforebegin"',
                        }),
                        node("BinaryExpression", 36, 43, {
                            operator: "+",
                            left: node("Literal", 36, 39, {
                                value: "a",
                                raw: '"a"',
                            }),
                            right: null,
                        }),
                    ],
                    optional: false,
                }),
            }),
        ],
    });
