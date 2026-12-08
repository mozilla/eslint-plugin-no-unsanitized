"use strict";

/**
 * Parser: fantasy-valueless-write
 * Source code: let n = 0; n §= ∅; y.innerHTML = n;
 *
 * `n §= ∅` is a compound assignment with an unknown operator and no
 * right-hand side. eslint-scope records it as a write reference to `n` whose
 * `writeExpr` is null. Unlike `n++`, its parent is not an UpdateExpression,
 * so variable tracing has to report it as an unexpected shape.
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
    node("Program", 0, 35, {
        sourceType: "module",
        comments: [],
        tokens: [],
        body: [
            // let n = 0;
            node("VariableDeclaration", 0, 10, {
                kind: "let",
                declarations: [
                    node("VariableDeclarator", 4, 9, {
                        id: node("Identifier", 4, 5, { name: "n" }),
                        init: node("Literal", 8, 9, { value: 0, raw: "0" }),
                    }),
                ],
            }),
            // n §= ∅;
            node("ExpressionStatement", 11, 18, {
                expression: node("AssignmentExpression", 11, 17, {
                    operator: "§=",
                    left: node("Identifier", 11, 12, { name: "n" }),
                    right: null,
                }),
            }),
            // y.innerHTML = n;
            node("ExpressionStatement", 19, 35, {
                expression: node("AssignmentExpression", 19, 34, {
                    operator: "=",
                    left: node("MemberExpression", 19, 30, {
                        object: node("Identifier", 19, 20, { name: "y" }),
                        property: node("Identifier", 21, 30, {
                            name: "innerHTML",
                        }),
                        computed: false,
                        optional: false,
                    }),
                    right: node("Identifier", 33, 34, { name: "n" }),
                }),
            }),
        ],
    });
