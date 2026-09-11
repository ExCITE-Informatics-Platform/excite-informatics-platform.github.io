#!/usr/bin/env node
// Validates every marketplace/*.yml against marketplace/schema.json.
// Run by `npm run validate:marketplace`, by prebuild, and by CI on pull requests.
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const Ajv = require('ajv/dist/2020');
const addFormats = require('ajv-formats');

const dir = path.join(__dirname, '..', 'marketplace');
const schema = JSON.parse(fs.readFileSync(path.join(dir, 'schema.json'), 'utf8'));
const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile(schema);

const files = fs.readdirSync(dir).filter((f) => /\.ya?ml$/.test(f)).sort();
let failed = 0;
for (const file of files) {
  const id = file.replace(/\.ya?ml$/, '');
  const problems = [];
  if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) problems.push('filename must be lowercase letters, digits and hyphens (it becomes the URL slug)');
  let data;
  try {
    data = yaml.load(fs.readFileSync(path.join(dir, file), 'utf8'), { schema: yaml.JSON_SCHEMA });
  } catch (e) {
    problems.push(`YAML parse error: ${e.message}`);
  }
  if (data && !validate(data)) {
    for (const err of validate.errors) problems.push(`${err.instancePath || '/'} ${err.message}`);
  }
  if (problems.length) {
    failed++;
    console.error(`✗ ${file}`);
    for (const p of problems) console.error(`    ${p}`);
  } else {
    console.log(`✓ ${file}`);
  }
}
if (failed) {
  console.error(`\n${failed} of ${files.length} listing(s) failed validation.`);
  process.exit(1);
}
console.log(`\n${files.length} listing(s) valid.`);
