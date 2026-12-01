import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { skills } from "../src/data/skills.js";
import { projects } from "../src/data/projects.js";
import { filterSkills } from "../src/data/filter-skills.js";

test("all original files are unchanged", () => {
    const hashes = JSON.parse(readFileSync(new URL("../scripts/original-hashes.json", import.meta.url)));
    for (const [path, expected] of Object.entries(hashes)) {
        const bytes = readFileSync(new URL(`../../${path}`, import.meta.url));
        assert.equal(createHash("sha256").update(bytes).digest("hex"), expected, path);
    }
});
test("all skills and projects retain their images and descriptions", () => {
    assert.equal(skills.length, 15);
    assert.equal(projects.length, 6);
    for (const item of [...skills, ...projects]) {
        assert.ok(existsSync(new URL(`../public/${item.image}`, import.meta.url)), item.image);
        assert.ok(item.name);
    }
    for (const project of projects) assert.ok(project.description.length > 40 && project.tags.length);
});
test("filters preserve shared categories and original order", () => {
    assert.deepEqual(filterSkills(skills, ""), skills);
    for (const category of ["frontend", "backend", "sp", "framework"]) {
        const result = filterSkills(skills, category);
        assert.ok(result.length > 0);
        assert.ok(result.every(skill => skill.categories.includes(category)));
    }
    assert.ok(filterSkills(skills, "backend").some(skill => skill.name === "Java"));
    assert.ok(filterSkills(skills, "sp").some(skill => skill.name === "Java"));
    assert.deepEqual(filterSkills(skills, "unknown"), []);
});
