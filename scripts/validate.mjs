import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SKILL_DIR = path.join(ROOT, 'skills', 'derja-tn');
const SKILL_MD = path.join(SKILL_DIR, 'SKILL.md');

const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}

function warn(msg) {
  warnings.push(msg);
}

/**
 * Minimal zero-dependency YAML frontmatter parser for SKILL.md.
 * Supports scalar values, folded/literal multiline strings (> / |), and one-level nested maps.
 */
function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    return null;
  }

  const rawYaml = match[1];
  const body = match[2];
  const lines = rawYaml.split(/\r?\n/);
  const data = {};

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith('#')) {
      i += 1;
      continue;
    }

    const keyMatch = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (!keyMatch) {
      fail(`Invalid frontmatter line ${i + 1}: "${line}"`);
      i += 1;
      continue;
    }

    const key = keyMatch[1];
    let val = keyMatch[2].trim();

    if (val === '>' || val === '|') {
      const blockLines = [];
      i += 1;
      while (i < lines.length && (/^\s+/.test(lines[i]) || lines[i].trim() === '')) {
        blockLines.push(lines[i].replace(/^\s+/, ''));
        i += 1;
      }
      data[key] = blockLines.join(val === '>' ? ' ' : '\n').replace(/\s+/g, val === '>' ? ' ' : '\n').trim();
      continue;
    }

    if (val === '') {
      const nested = {};
      i += 1;
      while (i < lines.length && /^\s+/.test(lines[i])) {
        const subMatch = lines[i].trim().match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
        if (subMatch) {
          nested[subMatch[1]] = subMatch[2].trim().replace(/^["']|["']$/g, '');
        }
        i += 1;
      }
      data[key] = nested;
      continue;
    }

    data[key] = val.replace(/^["']|["']$/g, '');
    i += 1;
  }

  return { data, body, rawYaml };
}

function estimateTokens(text) {
  const charEstimate = Math.ceil(text.length / 4);
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  const wordEstimate = Math.ceil(wordCount * 1.33);
  return {
    chars: text.length,
    words: wordCount,
    charEstimate,
    wordEstimate,
    conservative: Math.max(charEstimate, wordEstimate)
  };
}

function validateSkillMd() {
  if (!fs.existsSync(SKILL_MD)) {
    fail(`Missing SKILL.md at ${SKILL_MD}`);
    return;
  }

  const content = fs.readFileSync(SKILL_MD, 'utf8');
  const parsed = parseFrontmatter(content);
  if (!parsed) {
    fail('SKILL.md must begin with valid YAML frontmatter delimited by ---');
    return;
  }

  const { data, body } = parsed;
  const dirName = path.basename(SKILL_DIR);

  // agentskills.io frontmatter rules
  if (!data.name || typeof data.name !== 'string') {
    fail('Frontmatter "name" is required.');
  } else {
    if (data.name.length < 1 || data.name.length > 64) {
      fail(`Frontmatter "name" must be 1-64 chars (got ${data.name.length}).`);
    }
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(data.name)) {
      fail(`Frontmatter "name" ("${data.name}") must be lowercase alphanumeric with single hyphens only.`);
    }
    if (data.name !== dirName) {
      fail(`Frontmatter "name" ("${data.name}") must match parent directory ("${dirName}").`);
    }
  }

  if (!data.description || typeof data.description !== 'string' || data.description.trim().length === 0) {
    fail('Frontmatter "description" is required and must be non-empty.');
  } else if (data.description.length > 1024) {
    fail(`Frontmatter "description" exceeds 1024 chars (got ${data.description.length}).`);
  }

  if (!data.license) {
    fail('Frontmatter "license" is required.');
  }

  // Token budget checks
  const fullTokens = estimateTokens(content);
  const bodyTokens = estimateTokens(body);

  if (fullTokens.conservative >= 5000) {
    fail(`SKILL.md token estimate (${fullTokens.conservative}) must be < 5000.`);
  }
  if (bodyTokens.conservative >= 3500) {
    warn(`SKILL.md body token estimate (${bodyTokens.conservative}) is >= 3500 target.`);
  }

  // Relative link checks (must exist, must be one level deep into references/ or assets/)
  const linkRegex = /\[[^\]]+\]\(([^)]+)\)/g;
  const linkedPaths = new Set();
  let match;
  while ((match = linkRegex.exec(body)) !== null) {
    const rawTarget = match[1].trim();
    if (/^(https?:|mailto:|#)/i.test(rawTarget)) {
      continue;
    }
    const cleanTarget = rawTarget.split('#')[0];
    const resolved = path.resolve(SKILL_DIR, cleanTarget);
    if (!resolved.startsWith(SKILL_DIR)) {
      fail(`Relative link escapes skill directory: ${rawTarget}`);
      continue;
    }
    if (!fs.existsSync(resolved)) {
      fail(`Broken relative link in SKILL.md: ${rawTarget}`);
      continue;
    }
    const rel = path.relative(SKILL_DIR, resolved).replace(/\\/g, '/');
    const segments = rel.split('/');
    if (segments.length !== 2 || !['references', 'assets'].includes(segments[0])) {
      fail(`Link in SKILL.md must be one-level-deep under references/ or assets/: ${rawTarget}`);
    }
    linkedPaths.add(rel);
  }

  // Ensure every file in references/ and assets/ is linked from SKILL.md
  for (const sub of ['references', 'assets']) {
    const subDir = path.join(SKILL_DIR, sub);
    if (!fs.existsSync(subDir)) {
      fail(`Missing required directory: skills/derja-tn/${sub}`);
      continue;
    }
    for (const file of fs.readdirSync(subDir)) {
      const rel = `${sub}/${file}`;
      if (!linkedPaths.has(rel)) {
        fail(`Unreferenced file in ${sub}/ (not linked from SKILL.md): ${rel}`);
      }
    }
  }

  console.log(
    `SKILL.md: name="${data.name}", description=${data.description.length} chars, ` +
    `body=${bodyTokens.words} words (~${bodyTokens.charEstimate} char-tokens / ~${bodyTokens.wordEstimate} word-tokens), ` +
    `full=~${fullTokens.conservative} tokens`
  );
}

function validateJsonl(filename, requiredKeys, extraCheck) {
  const filePath = path.join(SKILL_DIR, 'assets', filename);
  if (!fs.existsSync(filePath)) {
    fail(`Missing asset JSONL file: assets/${filename}`);
    return;
  }

  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length === 0) {
    fail(`assets/${filename} must contain at least 1 JSONL record.`);
    return;
  }

  const seenIds = new Set();
  lines.forEach((line, idx) => {
    let obj;
    try {
      obj = JSON.parse(line);
    } catch (err) {
      fail(`assets/${filename} line ${idx + 1}: invalid JSON (${err.message})`);
      return;
    }

    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
      fail(`assets/${filename} line ${idx + 1}: must be a JSON object.`);
      return;
    }

    for (const key of requiredKeys) {
      if (typeof obj[key] !== 'string' || obj[key].trim().length === 0) {
        fail(`assets/${filename} line ${idx + 1}: missing or empty string key "${key}".`);
      }
    }

    if (obj.id) {
      if (seenIds.has(obj.id)) {
        fail(`assets/${filename} line ${idx + 1}: duplicate id "${obj.id}".`);
      }
      seenIds.add(obj.id);
    }

    if (extraCheck) {
      extraCheck(obj, idx + 1, filename);
    }
  });

  console.log(`assets/${filename}: ${lines.length} valid JSONL record(s), ${seenIds.size} unique ID(s).`);
}

function validateEvals() {
  const briefsPath = path.join(ROOT, 'evals', 'briefs.json');
  const rubricPath = path.join(ROOT, 'evals', 'rubric.md');

  if (!fs.existsSync(briefsPath)) {
    fail('Missing evals/briefs.json');
  } else {
    try {
      const briefs = JSON.parse(fs.readFileSync(briefsPath, 'utf8'));
      if (!Array.isArray(briefs) || briefs.length < 6) {
        fail(`evals/briefs.json must contain at least 6 eval briefs (got ${Array.isArray(briefs) ? briefs.length : 'non-array'}).`);
      } else {
        const ids = new Set();
        for (const b of briefs) {
          if (!b.id || !b.mode || !b.prompt || !Array.isArray(b.must_pass)) {
            fail(`evals/briefs.json entry missing required fields (id, mode, prompt, must_pass).`);
          }
          if (ids.has(b.id)) {
            fail(`evals/briefs.json duplicate id "${b.id}".`);
          }
          ids.add(b.id);
        }
        console.log(`evals/briefs.json: ${briefs.length} valid test brief(s).`);
      }
    } catch (err) {
      fail(`evals/briefs.json invalid JSON: ${err.message}`);
    }
  }

  if (!fs.existsSync(rubricPath)) {
    fail('Missing evals/rubric.md');
  }
}

validateSkillMd();
validateJsonl('corpus-contrasts.jsonl', ['id', 'category', 'bad', 'good', 'why']);
validateJsonl('lexicon-confirmed.jsonl', ['id', 'term', 'gloss', 'pos', 'notes', 'confirmed_by'], (obj, lineNum, fname) => {
  if (obj.term.includes('[?]')) {
    fail(`assets/${fname} line ${lineNum}: unconfirmed "[?]" marker forbidden in confirmed lexicon.`);
  }
});
validateJsonl('patches.jsonl', ['id', 'source_loop', 'trigger', 'rule', 'status']);
validateEvals();

if (warnings.length > 0) {
  console.warn('\nWarnings:');
  for (const w of warnings) console.warn(`  - ${w}`);
}

if (errors.length > 0) {
  console.error('\nValidation FAILED:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log('\nValidation PASSED with 0 errors.');
