// brand-identity-tournament and logo-design named four skills that lived in the design-system plugin
// until it dropped them; launch only warns about a missing skill, so both ran with agents that had no
// brief template and no rubric. These tests resolve every name through the launcher's own resolver,
// with no consumer and no home, so a copy on the developer's machine cannot hide a gap.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolveSkill, skillDirs } from "../../topology/lib/resolve.mjs";

const PLUGIN_ROOT = fileURLToPath(new URL("../..", import.meta.url));
const read = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), "utf8");
const WORKFLOWS = ["brand-identity-tournament", "logo-design"];
const BRAND_SKILLS = ["brand-brief", "brand-concept", "brand-explore", "brand-judge"];
// The operator picks one of these at launch. They ship in other plugins, which the launcher does not
// search, so each option has to say what to install. Anything else external is a defect.
const EXTERNAL_IMAGE_SKILLS = ["deepinfra", "gpt-image-2"];
const dirs = skillDirs({ pluginRoot: PLUGIN_ROOT });

/** Names in agents[].skills with templates left in, plus every "<some-name> skill" in the prose. */
function namedSkills(text) {
  const spec = JSON.parse(text);
  const declared = spec.agents.flatMap((agent) => agent.skills ?? []);
  const prose = [...text.matchAll(/\b([a-z0-9]+(?:-[a-z0-9]+)+) skill\b/g)].map((match) => match[1]);
  return { spec, declared, prose };
}

for (const name of WORKFLOWS) {
  test(`${name}: every skill it names ships with this plugin`, async () => {
    const { spec, declared, prose } = namedSkills(read(`workflows/${name}.json`));
    const templated = declared.filter((skill) => skill.includes("{{"));
    assert.deepEqual(templated, name === "logo-design" ? ["{{inputs.image_skill}}"] : []);

    const external = (spec.inputs.image_skill?.options ?? []).map((option) => option.value).filter((value) => value !== "none");
    assert.deepEqual(external.toSorted(), name === "logo-design" ? EXTERNAL_IMAGE_SKILLS : []);

    const names = [...new Set([...declared, ...prose])].filter((skill) => !skill.includes("{{") && !external.includes(skill));
    // Coverage, so an empty parse cannot pass.
    assert.ok(names.length >= 4, `only ${names.length} skill names parsed`);
    for (const skill of names) {
      const { path } = await resolveSkill(skill, dirs);
      assert.ok(path, `${name} names "${skill}", which no skill directory in this plugin provides`);
      assert.equal(readFileSync(path, "utf8").match(/^name: (.+)$/m)?.[1], skill, `${path} declares another name`);
    }
  });
}

test("the two workflows use all four brand skills, and a missing skill is reported as missing", async () => {
  const used = new Set(WORKFLOWS.flatMap((name) => namedSkills(read(`workflows/${name}.json`)).declared));
  for (const skill of BRAND_SKILLS) assert.ok(used.has(skill), `no workflow uses ${skill}`);
  assert.equal((await resolveSkill("brand-does-not-exist", dirs)).path, null);
});

test("logo-design says where each external image skill comes from", () => {
  const { options } = JSON.parse(read("workflows/logo-design.json")).inputs.image_skill;
  for (const skill of EXTERNAL_IMAGE_SKILLS) {
    const { description } = options.find((option) => option.value === skill);
    assert.match(description, /plugin/, `${skill} does not name its plugin`);
    assert.match(description, /--skills-dir/, `${skill} does not say how launch finds it`);
  }
  const sibling = fileURLToPath(new URL("../../../design-skills/skills/gpt-image-2/SKILL.md", import.meta.url));
  assert.ok(existsSync(sibling), "design-skills no longer ships gpt-image-2");
});

test("the brand skills and workflows follow the current design-system layout and parent identity", () => {
  const files = [...BRAND_SKILLS.map((skill) => `skills/${skill}/SKILL.md`), ...WORKFLOWS.map((name) => `workflows/${name}.json`)];
  // Paths and names the design-system repository no longer has.
  const gone = /profiles\/|tokens\/(?:README|bytedesk)|scripts\/validate|--bd-accent-|assets\/brand|design-system-assets/;
  for (const file of files) assert.doesNotMatch(read(file), gone, file);

  for (const skill of ["brand-brief", "brand-judge"]) {
    const text = read(`skills/${skill}/SKILL.md`);
    assert.match(text, /ByteDeskAI Signature/, `${skill} does not name the parent logo`);
    assert.match(text, /Pilot's head/, `${skill} does not name the small mark`);
    assert.match(text, /woven B[^.]*retired/, `${skill} does not retire the woven B`);
  }
});
