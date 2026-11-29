import { readFile, writeFile } from 'node:fs/promises';

const appPath = 'ai-scientific-calculator/src/App.tsx';
const solverPath = 'ai-scientific-calculator/src/lib/solver.ts';
const cssPath = 'ai-scientific-calculator/src/styles.css';
const read = (path) => readFile(path, 'utf8');
const write = (path, value) => writeFile(path, value, 'utf8');

let app = await read(appPath);
const startMarker = "        {tab === 'ai' && (";
const endMarker = "        {tab === 'advanced' && (";
const start = app.indexOf(startMarker);
const end = app.indexOf(endMarker, start + startMarker.length);
if (start < 0 || end < 0) throw new Error('Could not locate the Ask AI screen in App.tsx.');
const aiScreen = "        {tab === 'ai' && (\n          <section className=\"screen-section ai-screen ai-chat-screen\">\n            <div className=\"section-heading ai-chat-heading\">\n              <div>\n                <div className=\"eyebrow\">NOVA · SCIENTIFIC ASSISTANT</div>\n                <h1>Ask Nova</h1>\n              </div>\n              <button className=\"ai-new-chat\" onClick={() => { setQuestion(''); setResult(null); setError(''); setAiExplanation(''); setVoiceError(''); }} aria-label=\"Start a new question\" title=\"New question\">\n                <RotateCcw size={17}/>\n              </button>\n            </div>\n            <div className=\"ai-chat-content\" aria-live=\"polite\">\n              {!result && !error && !aiExplanation && !aiLoading ? (\n                <div className=\"ai-welcome\">\n                  <div className=\"ai-welcome-mark\"><Sparkles size={23}/></div>\n                  <h2>What can I help you solve?</h2>\n                  <p>Ask in Hindi, English or Hinglish.</p>\n                  <div className=\"ai-suggestions\">\n                    {[\n                      { title: 'Solve an equation', detail: 'x² − 5x + 6 = 0', prompt: 'Solve x square minus 5x plus 6 equals zero.', mark: 'x²' },\n                      { title: 'Find a derivative', detail: 'Differentiate x³ + 2x² − 5x', prompt: 'Differentiate x cube plus 2x square minus 5x with respect to x.', mark: 'd/dx' },\n                      { title: 'Solve for t', detail: 'Work with natural logs and powers', prompt: 'Natural log of 20 minus natural log of 29 equals 7.49 into 10 power minus 3 times t. Find t.', mark: 't' },\n                    ].map((suggestion) => (\n                      <button className=\"ai-suggestion\" key={suggestion.title} onClick={() => { setQuestion(suggestion.prompt); setError(''); questionRef.current?.focus(); }}>\n                        <span className=\"ai-suggestion-mark\">{suggestion.mark}</span>\n                        <span className=\"ai-suggestion-copy\">\n                          <strong>{suggestion.title}</strong>\n                          <small>{suggestion.detail}</small>\n                        </span>\n                        <ArrowRight size={16}/>\n                      </button>\n                    ))}\n                  </div>\n                </div>\n              ) : (\n                <div className=\"ai-chat-thread\">\n                  {question.trim() && (\n                    <div className=\"chat-user-bubble\">\n                      <span>YOU</span>\n                      <p>{question}</p>\n                    </div>\n                  )}\n                  {aiLoading && (\n                    <div className=\"chat-assistant-reply\">\n                      <div className=\"chat-assistant-avatar\"><Sparkles size={16}/></div>\n                      <div className=\"chat-thinking\"><span className=\"spinner\"/> Working through the maths…</div>\n                    </div>\n                  )}\n                  {error && (\n                    <div className=\"chat-error-message\">\n                      <CircleHelp size={17}/>\n                      <span>{error}</span>\n                      <button onClick={() => setError('')} aria-label=\"Dismiss error\"><X size={15}/></button>\n                    </div>\n                  )}\n                  {aiExplanation && (\n                    <div className=\"chat-assistant-reply\">\n                      <div className=\"chat-assistant-avatar\"><Sparkles size={16}/></div>\n                      <p>{aiExplanation}</p>\n                    </div>\n                  )}\n                  {result && (\n                    <div className=\"chat-result-wrap\">\n                      <ResultCard data={result} showSteps={showSteps} onToggleSteps={() => setShowSteps((v) => !v)} onCopy={copyText}/>\n                    </div>\n                  )}\n                </div>\n              )}\n            </div>\n            <div className=\"ai-composer-dock\">\n              {health === 'missing' && <div className=\"ai-status-note\">AI key abhi configured nahi hai. Calculator ke baaki features available hain.</div>}\n              {health === 'offline' && <div className=\"ai-status-note\">AI service abhi reachable nahi hai. Internet connection check karke dobara try karo.</div>}\n              {voiceError && <div className=\"ai-status-note\">{voiceError}</div>}\n              <div className=\"ai-composer\">\n                <textarea\n                  id=\"ai-question\"\n                  ref={questionRef}\n                  value={question}\n                  onChange={(event) => setQuestion(event.target.value)}\n                  onKeyDown={(event) => {\n                    if (event.key === 'Enter' && !event.shiftKey) {\n                      event.preventDefault();\n                      if (question.trim() && !aiLoading) void runAI();\n                    }\n                  }}\n                  placeholder=\"Message NovaCalc…\"\n                  rows={2}\n                  aria-label=\"Ask a maths question\"\n                />\n                <div className=\"ai-composer-controls\">\n                  <div className=\"ai-composer-tools\">\n                    <button className={'voice-button ai-voice-button ' + (voiceOn ? 'recording' : '')} onClick={voiceOn ? stopVoice : startVoice} aria-label={voiceOn ? 'Stop voice input' : 'Speak your question'}>\n                      {voiceOn ? <MicOff size={17}/> : <Mic size={17}/>}\n                      <span>{voiceOn ? 'Listening' : 'Speak'}</span>\n                    </button>\n                    <button className=\"language-toggle ai-language-toggle\" onClick={() => setVoiceLanguage((language) => language === 'hi-IN' ? 'en-IN' : 'hi-IN')} aria-label=\"Switch voice language\">\n                      <Languages size={15}/>\n                      <span>{voiceLanguage === 'hi-IN' ? 'Hindi' : 'English'}</span>\n                      <ChevronDown size={13}/>\n                    </button>\n                  </div>\n                  <button className=\"ai-send-button\" onClick={runAI} disabled={!question.trim() || aiLoading} aria-label=\"Send question\">\n                    {aiLoading ? <span className=\"spinner\"/> : <ArrowRight size={19}/>}\n                  </button>\n                </div>\n              </div>\n              <p className=\"ai-composer-hint\">NovaCalc can make mistakes. Verify important results.</p>\n            </div>\n          </section>\n        )}\n\n";
app = app.slice(0, start) + aiScreen + app.slice(end);
await write(appPath, app);

let solver = await read(solverPath);
const importLine = "import nerdamer from 'nerdamer';";
if (!solver.includes("nerdamer/Calculus")) {
  if (!solver.includes(importLine)) throw new Error('Could not locate Nerdamer import in solver.ts.');
  solver = solver.replace(importLine, [importLine, "import 'nerdamer/Algebra';", "import 'nerdamer/Calculus';", "import 'nerdamer/Solve';"].join('\n'));
  await write(solverPath, solver);
}

const arrayVariableCall = 'nerdamer.solveEquations(equation, [variable])';
const stringVariableCall = 'nerdamer.solveEquations(equation, variable)';
if (solver.includes(arrayVariableCall)) {
  solver = solver.replace(arrayVariableCall, stringVariableCall);
  await write(solverPath, solver);
} else if (!solver.includes(stringVariableCall)) {
  throw new Error('Could not locate Nerdamer solveEquations call in solver.ts.');
}

let css = await read(cssPath);
const marker = '/* NovaCalc clean conversational Ask AI layout */';
if (!css.includes(marker)) {
  css += '\n' + "/* NovaCalc clean conversational Ask AI layout */\\n\n/* NovaCalc clean conversational Ask AI layout */\n.ai-chat-screen { min-height: calc(100svh - 255px - env(safe-area-inset-bottom)); gap: 0; }\n.ai-chat-heading { flex: 0 0 auto; margin-bottom: 4px; }\n.ai-chat-heading h1 { margin-bottom: 0; }\n.ai-new-chat { width: 40px; height: 40px; display: grid; place-items: center; border: 1px solid rgba(160,174,208,.14); border-radius: 50%; background: rgba(20,25,37,.72); color: #b9c1d4; }\n.ai-chat-content { flex: 1 1 auto; min-height: 190px; display: flex; align-items: center; padding: 22px 0 18px; overflow-y: auto; }\n.ai-welcome { width: 100%; max-width: 440px; margin: auto; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 10px; }\n.ai-welcome-mark { width: 48px; height: 48px; display: grid; place-items: center; margin-bottom: 4px; border-radius: 17px; color: #c7bfff; background: rgba(153,140,255,.12); border: 1px solid rgba(153,140,255,.17); }\n.ai-welcome h2 { margin: 2px 0 0; font-size: clamp(20px,5vw,24px); letter-spacing: -.65px; }\n.ai-welcome > p { margin: 0; color: #8994a8; font-size: 12px; }\n.ai-suggestions { width: 100%; display: flex; flex-direction: column; gap: 3px; margin-top: 16px; }\n.ai-suggestion { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 58px; padding: 9px 5px; border: 0; border-top: 1px solid rgba(160,174,208,.1); border-radius: 0; background: transparent; color: #aeb8ca; text-align: left; }\n.ai-suggestion:last-child { border-bottom: 1px solid rgba(160,174,208,.1); }\n.ai-suggestion-mark { flex: 0 0 34px; width: 34px; height: 34px; display: grid; place-items: center; border-radius: 11px; background: rgba(153,140,255,.1); color: #c3baff; font: 700 10px \"DM Mono\",monospace; }\n.ai-suggestion-copy { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 3px; }\n.ai-suggestion-copy strong { color: #dce1ec; font-size: 12px; font-weight: 650; }\n.ai-suggestion-copy small { color: #78849a; font-size: 10px; line-height: 1.4; }\n.ai-suggestion > svg { flex: 0 0 auto; color: #9286e8; }\n.ai-chat-thread { width: 100%; display: flex; flex-direction: column; gap: 14px; margin: auto 0 0; }\n.chat-user-bubble { align-self: flex-end; max-width: 90%; padding: 11px 14px; border: 1px solid rgba(153,140,255,.13); border-radius: 18px 18px 5px 18px; background: rgba(93,81,160,.18); color: #edf0f8; }\n.chat-user-bubble span { display: block; margin-bottom: 5px; color: #a99df4; font-size: 8px; font-weight: 800; letter-spacing: 1px; }\n.chat-user-bubble p { margin: 0; font-size: 12px; line-height: 1.55; white-space: pre-wrap; overflow-wrap: anywhere; }\n.chat-assistant-reply { display: flex; align-items: flex-start; gap: 10px; color: #c1cada; font-size: 12px; line-height: 1.6; }\n.chat-assistant-reply p { margin: 2px 0 0; }\n.chat-assistant-avatar { flex: 0 0 30px; width: 30px; height: 30px; display: grid; place-items: center; border-radius: 10px; background: rgba(153,140,255,.12); color: #c3baff; }\n.chat-thinking { display: flex; align-items: center; gap: 9px; padding-top: 7px; color: #a9b3c5; font-size: 12px; }\n.chat-error-message { display: flex; align-items: flex-start; gap: 9px; padding: 11px 12px; border: 1px solid rgba(255,130,143,.17); border-radius: 14px; background: rgba(255,130,143,.07); color: #efaab3; font-size: 11px; line-height: 1.5; }\n.chat-error-message > svg { flex: 0 0 auto; margin-top: 1px; }\n.chat-error-message span { flex: 1; }\n.chat-error-message button { border: 0; padding: 0; background: transparent; color: #e69aa4; }\n.chat-result-wrap { width: 100%; }\n.chat-result-wrap .result-card { width: 100%; }\n.ai-composer-dock { position: sticky; bottom: calc(63px + env(safe-area-inset-bottom)); z-index: 3; flex: 0 0 auto; margin-top: auto; padding-top: 10px; background: linear-gradient(180deg,rgba(9,12,19,0),rgba(9,12,19,.96) 24%); }\n.ai-composer { display: flex; flex-direction: column; gap: 7px; padding: 10px 10px 9px 15px; border: 1px solid rgba(160,174,208,.17); border-radius: 24px; background: rgba(29,32,43,.96); box-shadow: 0 12px 30px rgba(0,0,0,.2); }\n.ai-composer textarea { width: 100%; min-height: 42px; max-height: 130px; resize: vertical; border: 0; outline: 0; background: transparent; color: #f1f3fa; padding: 4px 1px; font: inherit; font-size: 13px; line-height: 1.5; }\n.ai-composer textarea::placeholder { color: #858da0; }\n.ai-composer-controls, .ai-composer-tools { display: flex; align-items: center; }\n.ai-composer-controls { justify-content: space-between; gap: 8px; }\n.ai-composer-tools { gap: 4px; }\n.ai-voice-button { border: 0; background: transparent; padding: 8px 7px; color: #bfc6d6; }\n.ai-language-toggle { gap: 5px; padding: 8px 7px; color: #9ea8bb; }\n.ai-send-button { flex: 0 0 39px; width: 39px; height: 39px; display: grid; place-items: center; border: 0; border-radius: 50%; background: linear-gradient(135deg,#7968ec,#a18aff); color: white; box-shadow: 0 5px 16px rgba(117,98,225,.28); }\n.ai-send-button:disabled { opacity: .35; box-shadow: none; }\n.ai-composer-hint { margin: 7px 0 0; text-align: center; color: #606c80; font-size: 9px; }\n.ai-status-note { margin: 0 0 8px; padding: 9px 11px; border-radius: 11px; background: rgba(255,190,112,.08); color: #d6b58b; font-size: 10px; line-height: 1.45; }\n@media (max-width: 360px) { .ai-chat-screen { min-height: calc(100svh - 235px - env(safe-area-inset-bottom)); } .ai-suggestion-copy small { font-size: 9px; } .ai-composer { padding-left: 12px; } .ai-voice-button span, .ai-language-toggle span { font-size: 9px; } }\n@media (prefers-reduced-motion: reduce) { .ai-chat-screen, .ai-suggestion, .ai-send-button { animation: none; transition: none; } }\n" + '\n';
  await write(cssPath, css);
}
console.log('Patched Nerdamer add-ons and redesigned the Ask AI screen.');


// Ask Nova input: preserve the submitted prompt in the conversation and clear
// the controlled textarea immediately after the user submits it.
let appFix = await read(appPath);
const questionStateAnchor = "  const [question, setQuestion] = useState('');";
if (!appFix.includes("const [lastAskedQuestion, setLastAskedQuestion]")) {
  if (!appFix.includes(questionStateAnchor)) throw new Error('Question state anchor missing.');
  appFix = appFix.replace(questionStateAnchor, questionStateAnchor + "\n  const [lastAskedQuestion, setLastAskedQuestion] = useState('');");
}
const runAiStart = appFix.indexOf("  async function runAI() {");
const runAiEnd = appFix.indexOf("  function runAdvanced()", runAiStart);
if (runAiStart < 0 || runAiEnd < 0) throw new Error('Could not locate runAI().');
let runAiBlock = appFix.slice(runAiStart, runAiEnd);
if (!runAiBlock.includes("const submittedQuestion = question.trim();")) {
  runAiBlock = runAiBlock.replace(
    "    if (!question.trim() || aiLoading) return;\n",
    "    if (!question.trim() || aiLoading) return;\n    const submittedQuestion = question.trim();\n    setLastAskedQuestion(submittedQuestion);\n    setQuestion('');\n"
  );
}
runAiBlock = runAiBlock.replace("JSON.stringify({ prompt: question.trim() })", "JSON.stringify({ prompt: submittedQuestion })");
runAiBlock = runAiBlock.replace("updateResult(data, 'ai', question.trim());", "updateResult(data, 'ai', submittedQuestion);");
appFix = appFix.slice(0, runAiStart) + runAiBlock + appFix.slice(runAiEnd);
const oldBubble = [
  "                  {question.trim() && (",
  "                    <div className=\"chat-user-bubble\">",
  "                      <span>YOU</span>",
  "                      <p>{question}</p>",
  "                    </div>",
  "                  )}"
].join("\n");
const newBubble = [
  "                  {lastAskedQuestion.trim() && (",
  "                    <div className=\"chat-user-bubble\">",
  "                      <span>YOU</span>",
  "                      <p>{lastAskedQuestion}</p>",
  "                    </div>",
  "                  )}"
].join("\n");
if (appFix.includes(oldBubble)) appFix = appFix.replace(oldBubble, newBubble);
else if (!appFix.includes("<p>{lastAskedQuestion}</p>")) throw new Error('Question bubble anchor missing.');
appFix = appFix.replace(
  "setQuestion(''); setResult(null); setError('');",
  "setQuestion(''); setLastAskedQuestion(''); setResult(null); setError('');"
);
appFix = appFix.replace(
  "onClick={() => { setQuestion(suggestion.prompt); setError(''); questionRef.current?.focus(); }}",
  "onClick={() => { setLastAskedQuestion(''); setQuestion(suggestion.prompt); setError(''); questionRef.current?.focus(); }}"
);
appFix = appFix.replace(
  "if (item.source === 'ai') setQuestion(item.question);",
  "if (item.source === 'ai') { setQuestion(item.question); setLastAskedQuestion(''); }"
);
await write(appPath, appFix);

// Replace the complete equation solver by bounded source markers. This avoids
// brittle line slicing around an internal "const equation" statement.
if (!solver.includes("knownValues?: Record<string, number>;")) {
  solver = solver.replace(
    "  clarificationQuestion: string | null;\n",
    "  clarificationQuestion: string | null;\n  knownValues?: Record<string, number>;\n"
  );
}
const equationFunctionStart = solver.indexOf("function calculateEquation(");
const solveFunctionStart = solver.indexOf("export function solveParsedMath(", equationFunctionStart);
if (equationFunctionStart < 0 || solveFunctionStart < 0) {
  throw new Error("Could not locate calculateEquation()/solveParsedMath() function boundaries.");
}
const calculateEquationReplacement = [
  "function calculateEquation(parsed: ParsedMathRequest): CalculationResult {",
  "  if (!parsed.equationLeft || !parsed.equationRight) throw new Error('Equation ke dono sides chahiye.');",
  "  const left = assertSafeExpression(parsed.equationLeft);",
  "  const right = assertSafeExpression(parsed.equationRight);",
  "  const variable = /^[a-zA-Z]$/.test(parsed.variable) ? parsed.variable : 'x';",
  "  const givenValues = Object.entries(parsed.knownValues || {}).filter(([name, value]) =>",
  "    /^[a-zA-Z]$/.test(name) && name !== variable && typeof value === 'number' && Number.isFinite(value)",
  "  );",
  "  const substituteKnownValues = (input: string) => givenValues.reduce(",
  "    (current, [name, value]) => current.replace(new RegExp('\\\\b' + name + '\\\\b', 'g'), '(' + String(value) + ')'),",
  "    input",
  "  );",
  "  const leftForSolve = substituteKnownValues(left);",
  "  const rightForSolve = substituteKnownValues(right);",
  "  const equation = leftForSolve + '=(' + rightForSolve + ')';",
  "  let roots: string[];",
  "  try {",
  "    roots = evaluateRoot(nerdamer.solveEquations(equation, variable), variable);",
  "  } catch {",
  "    throw new Error('Is equation ko symbolic solver solve nahi kar paaya. Equation aur variable check karo.');",
  "  }",
  "  if (!roots.length) throw new Error('Is equation ka solution nahi mila.');",
  "  const givenValueSteps: WorkedStep[] = givenValues.length ? [",
  "    { title: 'Given values', formula: givenValues.map(([name, value]) => name + ' = ' + value).join(', ') },",
  "    { title: 'Substitute known values', formula: leftForSolve + ' = ' + rightForSolve },",
  "  ] : [];",
  "  const steps: WorkedStep[] = [",
  "    { title: 'Given equation', formula: left + ' = ' + right },",
  "    ...givenValueSteps,",
  "    { title: 'Bring all terms to one side', formula: '(' + leftForSolve + ') - (' + rightForSolve + ') = 0' },",
  "  ];",
  "  const normalizedRoots = roots.map((root) => {",
  "    try {",
  "      const value = evaluateSafe(root);",
  "      return { raw: root, shown: formatValue(value), numeric: typeof value === 'number' ? value : Number.NaN };",
  "    } catch {",
  "      return { raw: root, shown: root, numeric: Number.NaN };",
  "    }",
  "  });",
  "  const answers = normalizedRoots.map((item) => item.shown);",
  "  steps.push({",
  "    title: 'Solve for the requested variable',",
  "    formula: variable + ' = ' + answers.join(' or '),",
  "  });",
  "  if (normalizedRoots.length === 1 && Number.isFinite(normalizedRoots[0].numeric)) {",
  "    const value = normalizedRoots[0].numeric;",
  "    try {",
  "      const lhs = formatValue(evaluateSafe(leftForSolve, { [variable]: value }));",
  "      const rhs = formatValue(evaluateSafe(rightForSolve, { [variable]: value }));",
  "      steps.push({ title: 'Check by substitution', formula: 'LHS = ' + lhs + '   |   RHS = ' + rhs, note: 'Dono sides approximately equal honi chahiye.' });",
  "    } catch {",
  "      // Keep the exact root when a numerical check is not available.",
  "    }",
  "  }",
  "  return {",
  "    title: 'Solve for ' + variable,",
  "    answer: variable + ' = ' + answers.join(', '),",
  "    exactAnswer: normalizedRoots.map((item) => item.raw).join(', '),",
  "    steps,",
  "  };",
  "}",
].join("\n");
solver = solver.slice(0, equationFunctionStart) + calculateEquationReplacement + "\n\n" + solver.slice(solveFunctionStart);
await write(solverPath, solver);

// Deterministically read numeric assignments and switch Groq to supported
// strict JSON Schema mode for GPT-OSS 20B.
const workerPath = 'ai-scientific-calculator/worker/index.ts';
let worker = await read(workerPath);
if (!worker.includes("knownValues: Record<string, number>;")) {
  worker = worker.replace(
    "  clarificationQuestion: string | null;\n",
    "  clarificationQuestion: string | null;\n  knownValues: Record<string, number>;\n"
  );
}
if (!worker.includes("knownValues: {},"))
  worker = worker.replace("    clarificationQuestion,\n  };", "    clarificationQuestion,\n    knownValues: {},\n  };");
const extractionHelper = [
  "function extractKnownValues(prompt: string): Record<string, number> {",
  "  const values: Record<string, number> = {};",
  "  const assignment = /(?:^|[^a-zA-Z0-9_])([a-z])\\s*=\\s*(-?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:e[+-]?\\d+)?)(?![a-zA-Z0-9_.])/gi;",
  "  let match: RegExpExecArray | null;",
  "  while ((match = assignment.exec(prompt)) !== null) {",
  "    const value = Number(match[2]);",
  "    if (Number.isFinite(value)) values[match[1].toLowerCase()] = value;",
  "  }",
  "  return values;",
  "}",
  ""
].join("\n");
if (!worker.includes("function extractKnownValues(")) {
  const exportIndex = worker.indexOf("\nexport default {");
  if (exportIndex < 0) throw new Error("Worker insertion point missing.");
  worker = worker.slice(0, exportIndex) + "\n" + extractionHelper + worker.slice(exportIndex);
}
worker = worker.replace(
  '- For a request to find a variable from an equation, use intent "solve", populate equationLeft and equationRight, and put the requested variable in variable. Set expression to null.',
  '- For a request to find a variable from an equation, use intent "solve", populate equationLeft and equationRight, and put the requested variable in variable. Set expression to null.\n- If the user gives a main equation plus a separate numeric assignment, e.g. "x + 2y = 3, x = 5", return only the main equation in equationLeft/equationRight and solve for the remaining variable (y). A separate assignment is a given value, not another equation.'
);
const strictFormat = [
  "            response_format: {",
  "              type: 'json_schema',",
  "              json_schema: {",
  "                name: 'novacalc_math_request',",
  "                strict: true,",
  "                schema: {",
  "                  type: 'object',",
  "                  properties: {",
  "                    intent: { type: 'string', enum: ['evaluate', 'solve', 'differentiate', 'integrate'] },",
  "                    expression: { anyOf: [{ type: 'string' }, { type: 'null' }] },",
  "                    equationLeft: { anyOf: [{ type: 'string' }, { type: 'null' }] },",
  "                    equationRight: { anyOf: [{ type: 'string' }, { type: 'null' }] },",
  "                    variable: { type: 'string' },",
  "                    explanation: { type: 'string' },",
  "                    clarificationQuestion: { anyOf: [{ type: 'string' }, { type: 'null' }] }",
  "                  },",
  "                  required: ['intent', 'expression', 'equationLeft', 'equationRight', 'variable', 'explanation', 'clarificationQuestion'],",
  "                  additionalProperties: false",
  "                }",
  "              }",
  "            },",
  "            reasoning_effort: 'low',",
  "            max_completion_tokens: 1000,"
].join("\n");
const oldFormat = "            response_format: { type: 'json_object' },\n            max_completion_tokens: 500,";
if (worker.includes(oldFormat)) worker = worker.replace(oldFormat, strictFormat);
else if (!worker.includes("type: 'json_schema'")) throw new Error('Groq response format anchor missing.');
const oldParsedReturn = [
  "        const parsed = cleanParsed(decoded);",
  "        if (!parsed) return json({ error: 'AI returned an unsupported maths request. Please rephrase it.' }, 422);",
  "        return json(parsed);"
].join("\n");
const newParsedReturn = [
  "        const parsed = cleanParsed(decoded);",
  "        if (!parsed) return json({ error: 'AI returned an unsupported maths request. Please rephrase it.' }, 422);",
  "        const knownValues = extractKnownValues(prompt);",
  "        parsed.knownValues = knownValues;",
  "        if (parsed.intent === 'solve' && parsed.equationLeft && parsed.equationRight) {",
  "          const symbolsText = (parsed.equationLeft + ' ' + parsed.equationRight).replace(/\\b(?:log10|log|sqrt|sin|cos|tan|asin|acos|atan|abs|exp|factorial)\\b/gi, ' ');",
  "          const symbols = Array.from(new Set(Array.from(symbolsText.matchAll(/(?<![A-Za-z])([a-z])(?![A-Za-z])/gi), (item) => item[1].toLowerCase())));",
  "          const unknownSymbols = symbols.filter((name) => name !== 'e' && name !== 'i' && !(name in knownValues));",
  "          if (unknownSymbols.length === 1) parsed.variable = unknownSymbols[0];",
  "        }",
  "        return json(parsed);"
].join("\n");
if (worker.includes(oldParsedReturn)) worker = worker.replace(oldParsedReturn, newParsedReturn);
else if (!worker.includes("parsed.knownValues = knownValues;")) throw new Error('Worker parsed-response anchor missing.');
await write(workerPath, worker);

// Expose only PWA assets while keeping the calculator behind the passcode gate.
const manifestPath = 'ai-scientific-calculator/public/manifest.webmanifest';
const manifest = JSON.parse(await read(manifestPath));
manifest.id = '/';
manifest.prefer_related_applications = false;
manifest.icons = (manifest.icons || []).map((icon) => ({ ...icon, purpose: 'any' }));
await write(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
const sw = [
  "const CACHE_NAME = 'novacalc-shell-v2';",
  "const APP_SHELL = ['/offline.html', '/manifest.webmanifest', '/icons/icon.svg', '/icons/icon-192.png', '/icons/icon-512.png'];",
  "",
  "self.addEventListener('install', (event) => {",
  "  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));",
  "});",
  "",
  "self.addEventListener('activate', (event) => {",
  "  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))).then(() => self.clients.claim()));",
  "});",
  "",
  "self.addEventListener('fetch', (event) => {",
  "  const request = event.request;",
  "  const url = new URL(request.url);",
  "  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;",
  "  if (request.mode === 'navigate') {",
  "    event.respondWith(fetch(request).catch(() => caches.match('/offline.html').then((cached) => cached || new Response('Offline', { status: 503 }))));",
  "    return;",
  "  }",
  "  if (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/icons/')) {",
  "    event.respondWith(caches.match(request).then((cached) => cached || fetch(request).then((response) => {",
  "      if (response.ok) caches.open(CACHE_NAME).then((cache) => cache.put(request, response.clone()));",
  "      return response;",
  "    })));",
  "  }",
  "});"
].join('\n') + '\n';
await write('ai-scientific-calculator/public/sw.js', sw);
await write('ai-scientific-calculator/public/offline.html', [
  '<!doctype html>',
  '<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#090b11"><title>NovaCalc · Offline</title>',
  '<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#090b11;color:#f3f4fa;font:16px system-ui;padding:24px;box-sizing:border-box}main{max-width:360px;text-align:center;padding:28px;border:1px solid #293047;border-radius:24px;background:#121725}p{color:#9aa6bc;line-height:1.6}</style></head>',
  '<body><main><h1>NovaCalc</h1><p>You are offline right now. Reconnect to the internet to use your calculator and AI assistant.</p></main></body></html>'
].join('\n') + '\n');
const mainPath = 'ai-scientific-calculator/src/main.tsx';
let main = await read(mainPath);
main = main.replace("navigator.serviceWorker.register('/sw.js')", "navigator.serviceWorker.register('/sw.js', { scope: '/' })");
await write(mainPath, main);
console.log('Applied NovaCalc equation, input reset, strict AI and PWA fixes.');
