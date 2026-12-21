"use strict";

/**
 * Parser: fantasy-valueless-assignment
 * Source code: y.innerHTML = ∅;
 *
 * An assignment to innerHTML without a right-hand side. `allowedExpression`
 * receives `null` and must treat it as unsafe instead of crashing.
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
    node("Program", 0, 16, {
        sourceType: "module",
        comments: [],
        tokens: [],
        body: [
            node("ExpressionStatement", 0, 16, {
                expression: node("AssignmentExpression", 0, 15, {
                    operator: "=",
                    left: node("MemberExpression", 0, 11, {
                        object: node("Identifier", 0, 1, { name: "y" }),
                        property: node("Identifier", 2, 11, {
                            name: "innerHTML",
                        }),
                        computed: false,
                        optional: false,
                    }),
                    right: null,
                }),
            }),
        ],
    });
