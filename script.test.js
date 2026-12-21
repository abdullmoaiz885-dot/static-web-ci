const test = require("node:test");
const assert = require("node:assert");
const { getGreeting } = require("./script.js");

test("Greeting should be Hello", () => {
    assert.strictEqual(getGreeting(), "Hello");
});