"use strict";

/**
 * Parser: fantasy-callable
 * Source code: §fantasyCallee§()
 */

exports.parse = (code) => ({
    type: "Program",
    loc: {
        start: { line: 1, column: 0 },
        end: { line: 1, column: code.length },
    },
    comments: [],
    errors: [],
    range: [0, code.length],
    tokens: [],
    body: [
        {
            type: "ExpressionStatement",
            loc: {
                start: 0,
                end: 5,
            },
            range: [0, 5],
            expression: {
                type: "CallExpression",
                loc: {
                    start: 0,
                    end: 5,
                },
                range: [0, 5],
                callee: {
                    type: "FantasyCallee",
                    loc: {
                        start: 0,
                        end: 3,
                    },
                    range: [0, 3],
                    name: "§fantasyCallee§",
                },
                arguments: [],
            },
        },
    ],
    sourceType: "module",
});
