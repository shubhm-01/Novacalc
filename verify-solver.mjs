import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const appRoot = fileURLToPath(new URL('./ai-scientific-calculator/', import.meta.url));
const { build } = await import(pathToFileURL(appRoot + '/node_modules/esbuild/lib/main.js').href);
const solverSource = await readFile(appRoot + '/src/lib/solver.ts', 'utf8');
const calculateIndex = solverSource.indexOf('function calculateEquation');
const solveIndex = solverSource.indexOf('export function solveParsedMath');
console.log('SOLVER_FUNCTION_BOUNDARIES', { calculateIndex, solveIndex, hasCalculate: calculateIndex >= 0 });
console.log('SOLVER_FUNCTION_EXCERPT', solverSource.slice(Math.max(0, calculateIndex - 160), Math.min(solverSource.length, solveIndex + 260)).replace(/\\n/g, '\\n'));
const bundledSolver = '/tmp/novacalc-solver-verification.mjs';
await build({
  entryPoints: [appRoot + '/src/lib/solver.ts'],
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: bundledSolver,
  logLevel: 'silent'
});
const { solveParsedMath, calculateExpression } = await import(pathToFileURL(bundledSolver).href);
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
assert.match(appSource, /const submittedQuestion = question\.trim\(\);/);
assert.match(appSource, /setQuestion\(''\);/);
assert.match(appSource, /<p>\{lastAskedQuestion\}<\/p>/);
const workerSource = await readFile(appRoot + '/worker/index.ts', 'utf8');
assert.match(workerSource, /type: 'json_schema'/);
assert.match(workerSource, /parsed\.knownValues = knownValues/);
console.log('NovaCalc verification passed: equation, quadratic, log10, input reset, strict AI schema and PWA assets.');
