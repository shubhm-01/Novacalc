import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const appRoot = fileURLToPath(new URL('./ai-scientific-calculator/', import.meta.url));
const { build } = await import(pathToFileURL(appRoot + '/node_modules/esbuild/lib/main.js').href);
const bundledSolver = '/tmp/novacalc-solver-verification.mjs';
await build({
  entryPoints: [appRoot + '/src/lib/solver.ts'],
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: bundledSolver,
  logLevel: 'silent'
});
const { solveParsedMath, calculateExpression, parseFreeFallQuestion } = await import(pathToFileURL(bundledSolver).href);
const equationResult = solveParsedMath({
  intent: 'solve', expression: null, equationLeft: 'x + 2*y', equationRight: '3',
  variable: 'y', knownValues: { x: 5 }, explanation: 'Given x=5, solve for y.', clarificationQuestion: null
});
assert.equal(equationResult.answer, 'y = -1', 'x+2y=3 with x=5 must solve to y=-1');
assert.ok(equationResult.steps.some((step) => step.title === 'Substitute known values'));
const quadratic = solveParsedMath({
  intent: 'solve', expression: null, equationLeft: 'x^2 - 5*x + 6', equationRight: '0',
  variable: 'x', knownValues: {}, explanation: '', clarificationQuestion: null
});
assert.match(quadratic.answer, /2/);
assert.match(quadratic.answer, /3/);
const logValue = Number(calculateExpression('log10(5)').answer);
assert.ok(Math.abs(logValue - Math.log10(5)) < 1e-10);

const freeFallPrompt = 'An object of 5 kg is dropped from a height of 5 m. Find work done by gravity and kinetic energy after 3 seconds.';
const freeFall = parseFreeFallQuestion(freeFallPrompt);
assert.ok(freeFall, 'free-fall problem should be recognised locally');
assert.equal(freeFall.physics.massKg, 5);
assert.equal(freeFall.physics.heightM, 5);
assert.equal(freeFall.physics.timeSeconds, 3);
const freeFallResult = solveParsedMath(freeFall);
assert.match(freeFallResult.answer, /245 J/);
assert.match(freeFallResult.answer, /2160\.9 J/);
assert.match(freeFallResult.answer, /already reached the ground/);
const bothFollowUp = parseFreeFallQuestion('Both', [freeFallPrompt]);
assert.ok(bothFollowUp, '"Both" should reuse the prior free-fall question');
assert.match(solveParsedMath(bothFollowUp).answer, /Work done by gravity/);

const manifest = JSON.parse(await readFile(appRoot + '/public/manifest.webmanifest', 'utf8'));
assert.equal(manifest.id, '/');
assert.equal(manifest.start_url, '/');
assert.equal(manifest.display, 'standalone');
for (const size of [192, 512]) {
  const icon = manifest.icons.find((item) => item.sizes === size + 'x' + size && item.type === 'image/png');
  assert.ok(icon);
  const bytes = await readFile(appRoot + '/public' + icon.src);
  assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(bytes.readUInt32BE(16), size);
  assert.equal(bytes.readUInt32BE(20), size);
}
const sw = await readFile(appRoot + '/public/sw.js', 'utf8');
assert.match(sw, /addEventListener\(['"]fetch['"]/);
assert.match(sw, /novacalc-shell-v2/);
await readFile(appRoot + '/public/offline.html');
const appSource = await readFile(appRoot + '/src/App.tsx', 'utf8');
assert.match(appSource, /const AI_CHAT_KEY = 'novacalc-ai-chat-v1'/);
assert.match(appSource, /chatMessages\.map\(\(message\)/);
assert.match(appSource, /conversation: conversationSnapshot/);
assert.match(appSource, /setQuestion\(''\);/);
assert.match(appSource, /parseFreeFallQuestion\(submittedQuestion, previousUserQuestions\)/);
const cssSource = await readFile(appRoot + '/src/styles.css', 'utf8');
assert.match(cssSource, /grid-template-columns: repeat\(4, minmax\(0, 1fr\)\)/);
assert.match(cssSource, /aspect-ratio: 1/);
assert.match(cssSource, /background: radial-gradient\(circle at 34% 22%/);
const workerSource = await readFile(appRoot + '/worker/index.ts', 'utf8');
assert.match(workerSource, /type: 'json_schema'/);
assert.match(workerSource, /parsed\.knownValues = knownValues/);
assert.match(workerSource, /body\.conversation/);
assert.match(workerSource, /\.\.\.conversation/);
console.log('NovaCalc verification passed: equation, quadratic, log10, input reset, strict AI schema and PWA assets.');
