import test from "node:test";
import assert from "node:assert/strict";
import { selectActiveSection } from "../src/hooks/section-visibility.js";

const sections = [
    { id: "hobbies", top: -1500 },
    { id: "experience", top: -1000 },
    { id: "education", top: 500 },
    { id: "services", top: 1000 },
    { id: "toolkit", top: 1800 },
    { id: "projects", top: 2400 }
];

test("long sections remain active until the next section reaches the navigation", () => {
    assert.equal(selectActiveSection(sections, 100), "experience");
    assert.equal(selectActiveSection(sections, 499), "experience");
    assert.equal(selectActiveSection(sections, 500), "education");
});

test("scrolling in either direction selects the section at the activation line", () => {
    assert.equal(selectActiveSection(sections, 1900), "toolkit");
    assert.equal(selectActiveSection(sections, 1100), "services");
    assert.equal(selectActiveSection(sections, -1200), "hobbies");
});

test("a short last section becomes active when the scrolling area reaches its end", () => {
    assert.equal(selectActiveSection(sections, 1900, true), "projects");
});

test("initial space and empty section lists are handled", () => {
    assert.equal(selectActiveSection([{ id: "hobbies", top: 300 }], 100), "hobbies");
    assert.equal(selectActiveSection([], 100), null);
});
