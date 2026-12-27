// Run with: npm test
import assert from "node:assert/strict";
import { randomBytes, scryptSync } from "node:crypto";
import { test } from "node:test";
import { entries, mergeProjects } from "../content/projects.ts";
import { checkPassword } from "../lib/password.ts";

const shown = entries.filter((e) => e.featured).length;

const row = (title: string, more = {}) => ({
  title, description: "From admin. More.", imageUrls: ["a.png"], techStack: ["X"], liveLink: "", githubLink: "", ...more,
});

test("admin text replaces the built-in text, without duplicates", () => {
  const all = mergeProjects([row("Cotton Bloom - Full Stack E-Commerce Platform")]);
  assert.equal(all.length, shown);
  assert.equal(all.find((p) => p.name === "Cotton Bloom")?.body, "From admin. More.");
});

test("a new admin project is added", () => {
  const all = mergeProjects([row("Brand new")]);
  assert.equal(all.length, shown + 1);
  assert.equal(all.find((p) => p.name === "Brand new")?.line, "From admin.");
});

test("projects that are not featured stay off the page", () => {
  const all = mergeProjects([row("Quiz platform"), row("Clinic-Mate")]);
  assert.equal(all.length, shown);
});

test("private repo links and unsafe links never show", () => {
  const repo = "https://github.com/Pasindu9225/";
  for (const name of ["click-ceylon", "bakery-x", "clinic-x", "POS", "quiz-app"])
    assert.equal(mergeProjects([row("New", { githubLink: repo + name })]).find((p) => p.name === "New")?.github, undefined, name);
  assert.equal(mergeProjects([row("New", { liveLink: "javascript:alert(1)" })]).find((p) => p.name === "New")?.live, undefined);
  assert.ok(mergeProjects([]).find((p) => p.name === "3D Warehouse")?.github);
});

test("password check", () => {
  const salt = randomBytes(16).toString("hex");
  const stored = `${salt}:${scryptSync("right", salt, 64).toString("hex")}`;
  assert.equal(checkPassword("right", stored), true);
  assert.equal(checkPassword("wrong", stored), false);
  for (const bad of [undefined, "", ":", "abc", "abc:def"]) assert.equal(checkPassword("", bad), false);
});
