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



// Professional Ask Nova: a persistent multi-turn conversation instead of a
// single replaceable question/result, plus a deterministic free-fall solver.
appFix = await read(appPath);
const aiChatHelpers = "const AI_CHAT_KEY = 'novacalc-ai-chat-v1';\ntype AIChatMessage = {\n  id: string;\n  role: 'user' | 'assistant';\n  content: string;\n  result?: CalculationResult;\n  kind?: 'error';\n};\n\nfunction readAIChat(): AIChatMessage[] {\n  try {\n    const stored = JSON.parse(localStorage.getItem(AI_CHAT_KEY) || '[]');\n    if (!Array.isArray(stored)) return [];\n    return stored.filter((message): message is AIChatMessage =>\n      Boolean(message)\n      && typeof message.id === 'string'\n      && (message.role === 'user' || message.role === 'assistant')\n      && typeof message.content === 'string'\n    ).slice(-80);\n  } catch {\n    return [];\n  }\n}\n\n";
if (!appFix.includes("const AI_CHAT_KEY = 'novacalc-ai-chat-v1';")) {
  appFix = appFix.replace('function readHistory(): HistoryItem[] {', aiChatHelpers + 'function readHistory(): HistoryItem[] {');
}
const questionState = "  const [question, setQuestion] = useState('');";
if (!appFix.includes('const [chatMessages, setChatMessages]')) {
  if (!appFix.includes(questionState)) throw new Error('Could not find the Ask Nova question state.');
  appFix = appFix.replace(questionState, questionState + "\n  const [chatMessages, setChatMessages] = useState<AIChatMessage[]>(readAIChat);\n  const chatBottomRef = useRef<HTMLDivElement>(null);");
}
appFix = appFix.replace("  const [lastAskedQuestion, setLastAskedQuestion] = useState('');\n", "");
appFix = appFix.replace("  const [aiExplanation, setAiExplanation] = useState('');\n", "");
appFix = appFix.replaceAll("setLastAskedQuestion('');", "");
appFix = appFix.replaceAll("setAiExplanation('');", "");

const aiStartMarker = "        {tab === 'ai' && (";
const aiEndMarker = "        {tab === 'advanced' && (";
const aiStart = appFix.indexOf(aiStartMarker);
const aiEnd = appFix.indexOf(aiEndMarker, aiStart);
if (aiStart < 0 || aiEnd < 0) throw new Error('Could not find the Ask Nova screen for replacement.');
const aiScreenReplacement = "        {tab === 'ai' && (\n          <section className=\"screen-section ai-screen ai-chat-screen\">\n            <div className=\"section-heading ai-chat-heading\">\n              <div>\n                <div className=\"eyebrow\">NOVA · SCIENTIFIC ASSISTANT</div>\n                <h1>Ask Nova</h1>\n              </div>\n              <button className=\"ai-new-chat\" onClick={() => { setQuestion(''); setChatMessages([]); setResult(null); setError(''); setVoiceError(''); }} aria-label=\"Start a new chat\" title=\"New chat\">\n                <RotateCcw size={17}/>\n              </button>\n            </div>\n            <div className=\"ai-chat-content\" aria-live=\"polite\">\n              {chatMessages.length === 0 ? (\n                <div className=\"ai-welcome\">\n                  <div className=\"ai-welcome-mark\"><Sparkles size={23}/></div>\n                  <h2>What can I help you solve?</h2>\n                  <p>Ask in Hindi, English or Hinglish. You can ask follow-up questions too.</p>\n                  <div className=\"ai-suggestions\">\n                    {[\n                      { title: 'Solve an equation', detail: 'x² − 5x + 6 = 0', prompt: 'Solve x square minus 5x plus 6 equals zero.', mark: 'x²' },\n                      { title: 'Find a derivative', detail: 'Differentiate x³ + 2x² − 5x', prompt: 'Differentiate x cube plus 2x square minus 5x with respect to x.', mark: 'd/dx' },\n                      { title: 'Free-fall physics', detail: 'Work and kinetic energy', prompt: 'An object of 5 kg is dropped from a height of 5 m. Find the work done by gravity and its kinetic energy after 3 seconds.', mark: 'mgh' },\n                    ].map((suggestion) => (\n                      <button className=\"ai-suggestion\" key={suggestion.title} onClick={() => { setQuestion(suggestion.prompt); setError(''); questionRef.current?.focus(); }}>\n                        <span className=\"ai-suggestion-mark\">{suggestion.mark}</span>\n                        <span className=\"ai-suggestion-copy\">\n                          <strong>{suggestion.title}</strong>\n                          <small>{suggestion.detail}</small>\n                        </span>\n                        <ArrowRight size={16}/>\n                      </button>\n                    ))}\n                  </div>\n                </div>\n              ) : (\n                <div className=\"ai-chat-thread\">\n                  {chatMessages.map((message) => (\n                    message.role === 'user' ? (\n                      <div className=\"chat-user-bubble\" key={message.id}>\n                        <span>YOU</span>\n                        <p>{message.content}</p>\n                      </div>\n                    ) : (\n                      <div className=\"chat-assistant-turn\" key={message.id}>\n                        <div className={'chat-assistant-reply ' + (message.kind === 'error' ? 'chat-assistant-error' : '')}>\n                          <div className=\"chat-assistant-avatar\"><Sparkles size={16}/></div>\n                          <p>{message.content}</p>\n                        </div>\n                        {message.result && (\n                          <div className=\"chat-result-wrap\">\n                            <ResultCard data={message.result} showSteps={showSteps} onToggleSteps={() => setShowSteps((v) => !v)} onCopy={copyText}/>\n                          </div>\n                        )}\n                      </div>\n                    )\n                  ))}\n                  {aiLoading && (\n                    <div className=\"chat-assistant-reply\">\n                      <div className=\"chat-assistant-avatar\"><Sparkles size={16}/></div>\n                      <div className=\"chat-thinking\"><span className=\"spinner\"/> Understanding your question…</div>\n                    </div>\n                  )}\n                  <div ref={chatBottomRef}/>\n                </div>\n              )}\n            </div>\n            <div className=\"ai-composer-dock\">\n              {health === 'missing' && <div className=\"ai-status-note\">AI service key is not configured yet. Local calculator and supported physics problems still work.</div>}\n              {health === 'offline' && <div className=\"ai-status-note\">AI service is unavailable right now. Check your connection and try again.</div>}\n              {voiceError && <div className=\"ai-status-note\">{voiceError}</div>}\n              <div className=\"ai-composer\">\n                <textarea\n                  id=\"ai-question\"\n                  ref={questionRef}\n                  value={question}\n                  onChange={(event) => setQuestion(event.target.value)}\n                  onKeyDown={(event) => {\n                    if (event.key === 'Enter' && !event.shiftKey) {\n                      event.preventDefault();\n                      if (question.trim() && !aiLoading) void runAI();\n                    }\n                  }}\n                  placeholder=\"Message NovaCalc…\"\n                  rows={2}\n                  aria-label=\"Ask Nova a question\"\n                />\n                <div className=\"ai-composer-controls\">\n                  <div className=\"ai-composer-tools\">\n                    <button className={'voice-button ai-voice-button ' + (voiceOn ? 'recording' : '')} onClick={voiceOn ? stopVoice : startVoice} aria-label={voiceOn ? 'Stop voice input' : 'Speak your question'}>\n                      {voiceOn ? <MicOff size={17}/> : <Mic size={17}/>}\n                      <span>{voiceOn ? 'Listening' : 'Speak'}</span>\n                    </button>\n                    <button className=\"language-toggle ai-language-toggle\" onClick={() => setVoiceLanguage((language) => language === 'hi-IN' ? 'en-IN' : 'hi-IN')} aria-label=\"Switch voice language\">\n                      <Languages size={15}/>\n                      <span>{voiceLanguage === 'hi-IN' ? 'Hindi' : 'English'}</span>\n                      <ChevronDown size={13}/>\n                    </button>\n                  </div>\n                  <button className=\"ai-send-button\" onClick={runAI} disabled={!question.trim() || aiLoading} aria-label=\"Send question\">\n                    {aiLoading ? <span className=\"spinner\"/> : <ArrowRight size={19}/>}\n                  </button>\n                </div>\n              </div>\n              <p className=\"ai-composer-hint\">NovaCalc can make mistakes. Verify important results.</p>\n            </div>\n          </section>\n        )}";
appFix = appFix.slice(0, aiStart) + aiScreenReplacement + "\n" + appFix.slice(aiEnd);

const runStart = appFix.indexOf("  async function runAI() {");
const runEnd = appFix.indexOf("  function runAdvanced()", runStart);
if (runStart < 0 || runEnd < 0) throw new Error('Could not find runAI() for replacement.');
const runAiReplacement = "  async function runAI() {\n    if (!question.trim() || aiLoading) return;\n    const submittedQuestion = question.trim();\n    const previousUserQuestions = chatMessages.filter((message) => message.role === 'user').map((message) => message.content);\n    const conversationSnapshot = chatMessages.slice(-12).map((message) => ({\n      role: message.role,\n      content: message.content + (message.result ? '\\nCalculated answer: ' + message.result.answer : ''),\n    }));\n\n    setQuestion('');\n    setAiLoading(true);\n    setResult(null);\n    setError('');\n    setChatMessages((current) => [...current, {\n      id: crypto.randomUUID(),\n      role: 'user',\n      content: submittedQuestion,\n    }].slice(-80));\n\n    try {\n      const localPhysicsRequest = parseFreeFallQuestion(submittedQuestion, previousUserQuestions);\n      let data: CalculationResult;\n      let explanation: string;\n\n      if (localPhysicsRequest) {\n        data = solveParsedMath(localPhysicsRequest);\n        explanation = localPhysicsRequest.explanation || 'Solved with the local physics engine using the stated values.';\n      } else {\n        const requestOptions = (passcode = ''): RequestInit => ({\n          method: 'POST',\n          headers: { 'content-type': 'application/json', ...(passcode ? { 'x-app-passcode': passcode } : {}) },\n          body: JSON.stringify({ prompt: submittedQuestion, conversation: conversationSnapshot }),\n        });\n        let passcode = sessionStorage.getItem('novacalc-app-passcode') || '';\n        let response = await fetch('/api/interpret', requestOptions(passcode));\n        if (response.status === 401) {\n          const entered = window.prompt('This is your private calculator. Enter the app passcode set in Cloudflare:');\n          if (!entered) throw new Error('App passcode required.');\n          passcode = entered.trim();\n          response = await fetch('/api/interpret', requestOptions(passcode));\n          if (response.ok) sessionStorage.setItem('novacalc-app-passcode', passcode);\n        }\n        const payload = await response.json() as ParsedMathRequest & { error?: string };\n        if (!response.ok) throw new Error(payload.error || 'Nova could not interpret this question.');\n        if (payload.clarificationQuestion) {\n          setChatMessages((current) => [...current, {\n            id: crypto.randomUUID(),\n            role: 'assistant',\n            content: payload.clarificationQuestion || 'Could you clarify what you want to calculate?',\n          }].slice(-80));\n          return;\n        }\n        data = solveParsedMath(payload);\n        explanation = payload.explanation || 'I interpreted your question and calculated the result below.';\n      }\n\n      updateResult(data, 'ai', submittedQuestion);\n      setChatMessages((current) => [...current, {\n        id: crypto.randomUUID(),\n        role: 'assistant',\n        content: explanation,\n        result: data,\n      }].slice(-80));\n    } catch (err) {\n      const message = err instanceof Error ? err.message : 'Nova could not complete that request.';\n      setChatMessages((current) => [...current, {\n        id: crypto.randomUUID(),\n        role: 'assistant',\n        content: message,\n        kind: 'error',\n      }].slice(-80));\n    } finally {\n      setAiLoading(false);\n    }\n  }";
appFix = appFix.slice(0, runStart) + runAiReplacement + "\n\n" + appFix.slice(runEnd);

if (!appFix.includes('localStorage.setItem(AI_CHAT_KEY')) {
  const historyEffect = "  useEffect(() => {\n    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 75)));\n  }, [history]);";
  const chatEffects = [
    historyEffect,
    "",
    "  useEffect(() => {",
    "    localStorage.setItem(AI_CHAT_KEY, JSON.stringify(chatMessages.slice(-80)));",
    "  }, [chatMessages]);",
    "",
    "  useEffect(() => {",
    "    if (tab === 'ai') chatBottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });",
    "  }, [chatMessages, aiLoading, tab]);"
  ].join("\n");
  if (!appFix.includes(historyEffect)) throw new Error('Could not find history persistence effect.');
  appFix = appFix.replace(historyEffect, chatEffects);
}

const oldLoadHistory = [
  "  function loadHistory(item: HistoryItem) {",
  "    setResult({ title: item.title, answer: item.answer, steps: item.steps });",
  "    setError('');",
  "    if (item.source === 'ai') { setQuestion(item.question);  }",
  "    if (item.source === 'calculator') setExpression(item.question);",
  "    setTab(item.source === 'ai' ? 'ai' : item.source === 'advanced' ? 'advanced' : 'calculator');",
  "  }"
].join("\n");
const newLoadHistory = [
  "  function loadHistory(item: HistoryItem) {",
  "    const restoredResult = { title: item.title, answer: item.answer, steps: item.steps };",
  "    setResult(restoredResult);",
  "    setError('');",
  "    if (item.source === 'ai') {",
  "      setQuestion('');",
  "      setChatMessages([",
  "        { id: crypto.randomUUID(), role: 'user', content: item.question },",
  "        { id: crypto.randomUUID(), role: 'assistant', content: item.title, result: restoredResult },",
  "      ]);",
  "    }",
  "    if (item.source === 'calculator') setExpression(item.question);",
  "    setTab(item.source === 'ai' ? 'ai' : item.source === 'advanced' ? 'advanced' : 'calculator');",
  "  }"
].join("\n");
if (appFix.includes(oldLoadHistory)) appFix = appFix.replace(oldLoadHistory, newLoadHistory);
else if (!appFix.includes("setChatMessages([") && appFix.includes("function loadHistory(item: HistoryItem)")) {
  const loadStart = appFix.indexOf("  function loadHistory(item: HistoryItem) {");
  const loadEnd = appFix.indexOf("\n\n  function nav(", loadStart);
  if (loadStart < 0 || loadEnd < 0) throw new Error('Could not replace history restoration.');
  appFix = appFix.slice(0, loadStart) + newLoadHistory + appFix.slice(loadEnd);
}

if (appFix.includes('<div className="app-shell">')) {
  appFix = appFix.replace('<div className="app-shell">', '<div className="app-shell" data-tab={tab}>');
}
const keysStart = appFix.indexOf("const KEYS = [");
const keysEnd = appFix.indexOf("\n];", keysStart);
if (keysStart < 0 || keysEnd < 0) throw new Error('Could not find calculator KEYS array.');
appFix = appFix.slice(0, keysStart) + "const KEYS = [\n  { label: 'AC', insert: 'clear', tone: 'utility' }, { label: '%', insert: '/100', tone: 'operator' }, { label: '⌫', insert: 'backspace', tone: 'utility' }, { label: '÷', insert: '/', tone: 'operator' },\n  { label: '7', insert: '7', tone: 'number' }, { label: '8', insert: '8', tone: 'number' }, { label: '9', insert: '9', tone: 'number' }, { label: '×', insert: '*', tone: 'operator' },\n  { label: '4', insert: '4', tone: 'number' }, { label: '5', insert: '5', tone: 'number' }, { label: '6', insert: '6', tone: 'number' }, { label: '−', insert: '-', tone: 'operator' },\n  { label: '1', insert: '1', tone: 'number' }, { label: '2', insert: '2', tone: 'number' }, { label: '3', insert: '3', tone: 'number' }, { label: '+', insert: '+', tone: 'operator' },\n  { label: '00', insert: '00', tone: 'number' }, { label: '0', insert: '0', tone: 'number' }, { label: '.', insert: '.', tone: 'number' }, { label: '=', insert: 'equals', tone: 'equals' },\n];" + appFix.slice(keysEnd + 3);

const clearKeyAnchor = "    if (key === 'backspace') {";
if (!appFix.includes("if (key === 'clear')")) {
  if (!appFix.includes(clearKeyAnchor)) throw new Error('Could not find appendKey() backspace handler.');
  appFix = appFix.replace(clearKeyAnchor, "    if (key === 'clear') {\n      setExpression('');\n      setResult(null);\n      setError('');\n      return;\n    }\n" + clearKeyAnchor);
}

const solverImportStart = appFix.indexOf("import {", appFix.indexOf("} from 'lucide-react';"));
const solverImportEnd = appFix.indexOf("} from './lib/solver';", solverImportStart);
if (solverImportStart < 0 || solverImportEnd < 0) throw new Error('Could not find the solver import in App.tsx.');
const solverImport = appFix.slice(solverImportStart, solverImportEnd);
const parserImportAnchor = 'type CalculationResult, type ParsedMathRequest, type WorkedStep,';
if (!solverImport.includes('parseFreeFallQuestion')) {
  if (!solverImport.includes(parserImportAnchor)) throw new Error('Could not find the solver import names in App.tsx.');
  appFix = appFix.replace(parserImportAnchor, parserImportAnchor + ' parseFreeFallQuestion,');
}
appFix = appFix.replace(
  "    setChatMessages((current) => [...current, {\\n      id: crypto.randomUUID(),\\n      role: 'user',\\n      content: submittedQuestion,\\n    }].slice(-80));",
  "    const userTurn: AIChatMessage = { id: crypto.randomUUID(), role: 'user', content: submittedQuestion };\\n    setChatMessages((current) => [...current, userTurn].slice(-80));"
);
appFix = appFix.replace(
  "          setChatMessages((current) => [...current, {\\n            id: crypto.randomUUID(),\\n            role: 'assistant',\\n            content: payload.clarificationQuestion || 'Could you clarify what you want to calculate?',\\n          }].slice(-80));",
  "          const clarificationTurn: AIChatMessage = { id: crypto.randomUUID(), role: 'assistant', content: payload.clarificationQuestion || 'Could you clarify what you want to calculate?' };\\n          setChatMessages((current) => [...current, clarificationTurn].slice(-80));"
);
appFix = appFix.replace(
  "      setChatMessages((current) => [...current, {\\n        id: crypto.randomUUID(),\\n        role: 'assistant',\\n        content: explanation,\\n        result: data,\\n      }].slice(-80));",
  "      const assistantTurn: AIChatMessage = { id: crypto.randomUUID(), role: 'assistant', content: explanation, result: data };\\n      setChatMessages((current) => [...current, assistantTurn].slice(-80));"
);
appFix = appFix.replace(
  "      setChatMessages((current) => [...current, {\\n        id: crypto.randomUUID(),\\n        role: 'assistant',\\n        content: message,\\n        kind: 'error',\\n      }].slice(-80));",
  "      const errorTurn: AIChatMessage = { id: crypto.randomUUID(), role: 'assistant', content: message, kind: 'error' };\\n      setChatMessages((current) => [...current, errorTurn].slice(-80));"
);


appFix = appFix.replace(
  /setChatMessages\(\(current\)\s*=>\s*\[\.\.\.current,\s*\{\s*id:\s*crypto\.randomUUID\(\),\s*role:\s*'user',\s*content:\s*submittedQuestion,\s*\}\]\.slice\(-80\)\);/,
  "const userTurn: AIChatMessage = { id: crypto.randomUUID(), role: 'user', content: submittedQuestion };\n    setChatMessages((current) => [...current, userTurn].slice(-80));"
);
appFix = appFix.replace(
  /setChatMessages\(\(current\)\s*=>\s*\[\.\.\.current,\s*\{\s*id:\s*crypto\.randomUUID\(\),\s*role:\s*'assistant',\s*content:\s*payload\.clarificationQuestion\s*\|\|\s*'Could you clarify what you want to calculate\?',\s*\}\]\.slice\(-80\)\);/,
  "const clarificationTurn: AIChatMessage = { id: crypto.randomUUID(), role: 'assistant', content: payload.clarificationQuestion || 'Could you clarify what you want to calculate?' };\n          setChatMessages((current) => [...current, clarificationTurn].slice(-80));"
);
appFix = appFix.replace(
  /setChatMessages\(\(current\)\s*=>\s*\[\.\.\.current,\s*\{\s*id:\s*crypto\.randomUUID\(\),\s*role:\s*'assistant',\s*content:\s*explanation,\s*result:\s*data,\s*\}\]\.slice\(-80\)\);/,
  "const assistantTurn: AIChatMessage = { id: crypto.randomUUID(), role: 'assistant', content: explanation, result: data };\n      setChatMessages((current) => [...current, assistantTurn].slice(-80));"
);
appFix = appFix.replace(
  /setChatMessages\(\(current\)\s*=>\s*\[\.\.\.current,\s*\{\s*id:\s*crypto\.randomUUID\(\),\s*role:\s*'assistant',\s*content:\s*message,\s*kind:\s*'error',\s*\}\]\.slice\(-80\)\);/,
  "const errorTurn: AIChatMessage = { id: crypto.randomUUID(), role: 'assistant', content: message, kind: 'error' };\n      setChatMessages((current) => [...current, errorTurn].slice(-80));"
);

await write(appPath, appFix);

// Extend the deterministic maths engine for dropped-object work and energy.
let solverFix = await read(solverPath);
const mathIntentLine = "export type MathIntent = 'evaluate' | 'solve' | 'differentiate' | 'integrate';";
if (solverFix.includes(mathIntentLine)) {
  solverFix = solverFix.replace(mathIntentLine, "export type MathIntent = 'evaluate' | 'solve' | 'differentiate' | 'integrate' | 'physics';\nexport interface FreeFallPhysicsData { type: 'free_fall'; massKg: number; heightM: number; timeSeconds: number | null; gravity: number; }");
}
if (!solverFix.includes('physics?: FreeFallPhysicsData | null;')) {
  const knownValuesLine = "  knownValues?: Record<string, number>;\n";
  if (!solverFix.includes(knownValuesLine)) throw new Error('Could not extend ParsedMathRequest with physics data.');
  solverFix = solverFix.replace(knownValuesLine, knownValuesLine + "  physics?: FreeFallPhysicsData | null;\n");
}
const solveParsedMarker = "export function solveParsedMath(parsed: ParsedMathRequest): CalculationResult {";
if (!solverFix.includes("function calculateFreeFall(")) {
  const solveIndex = solverFix.indexOf(solveParsedMarker);
  if (solveIndex < 0) throw new Error('Could not find solveParsedMath() for physics integration.');
  solverFix = solverFix.slice(0, solveIndex) + "function calculateFreeFall(physics: FreeFallPhysicsData | null | undefined): CalculationResult {\n  if (!physics) throw new Error('Free-fall details are missing.');\n  const mass = physics.massKg;\n  const height = physics.heightM;\n  const gravity = physics.gravity > 0 ? physics.gravity : 9.8;\n  const time = physics.timeSeconds;\n  if (!(mass > 0) || !(height > 0) || !Number.isFinite(mass) || !Number.isFinite(height)) {\n    throw new Error('Mass and drop height must be positive values.');\n  }\n\n  const work = mass * gravity * height;\n  const impactSpeed = Math.sqrt(2 * gravity * height);\n  const impactKineticEnergy = 0.5 * mass * impactSpeed * impactSpeed;\n  const fallTime = Math.sqrt((2 * height) / gravity);\n  const answerLines = [\n    'Work done by gravity: ' + formatValue(work) + ' J',\n    'Kinetic energy just before impact: ' + formatValue(impactKineticEnergy) + ' J',\n    'Time to reach the ground: ' + formatValue(Number(fallTime.toFixed(2))) + ' s',\n  ];\n  const steps: WorkedStep[] = [\n    { title: 'Given values', formula: 'm = ' + formatValue(mass) + ' kg, h = ' + formatValue(height) + ' m, g = ' + formatValue(gravity) + ' m/s²' + (time === null ? '' : ', t = ' + formatValue(time) + ' s'), note: 'Assuming the object is released from rest and air resistance is ignored.' },\n    { title: 'Work done by gravity', formula: 'W = mgh = ' + formatValue(mass) + ' × ' + formatValue(gravity) + ' × ' + formatValue(height) + ' = ' + formatValue(work) + ' J' },\n    { title: 'Speed just before impact', formula: 'v = √(2gh) = √(2 × ' + formatValue(gravity) + ' × ' + formatValue(height) + ') = ' + formatValue(impactSpeed) + ' m/s' },\n    { title: 'Kinetic energy just before impact', formula: 'KE = ½mv² = ½ × ' + formatValue(mass) + ' × ' + formatValue(impactSpeed) + '² = ' + formatValue(impactKineticEnergy) + ' J' },\n    { title: 'Time to reach the ground', formula: 't = √(2h/g) = ' + formatValue(Number(fallTime.toFixed(2))) + ' s' },\n  ];\n\n  if (time !== null && Number.isFinite(time) && time >= 0) {\n    if (time < fallTime) {\n      const distance = 0.5 * gravity * time * time;\n      const speed = gravity * time;\n      const kineticEnergy = 0.5 * mass * speed * speed;\n      answerLines.push('Kinetic energy after ' + formatValue(time) + ' s while falling: ' + formatValue(kineticEnergy) + ' J');\n      steps.push({ title: 'Kinetic energy at the requested time', formula: 'v = gt = ' + formatValue(gravity) + ' × ' + formatValue(time) + ' = ' + formatValue(speed) + ' m/s; KE = ½mv² = ' + formatValue(kineticEnergy) + ' J' });\n      steps.push({ title: 'Distance fallen by that time', formula: 's = ½gt² = ' + formatValue(distance) + ' m' });\n    } else {\n      const idealDistance = 0.5 * gravity * time * time;\n      const idealKineticEnergy = 0.5 * mass * gravity * gravity * time * time;\n      answerLines.push('At ' + formatValue(time) + ' s after release, the object has already reached the ground. Its kinetic energy after impact cannot be determined without collision or rebound details.');\n      answerLines.push('Ideal free-fall KE at ' + formatValue(time) + ' s (ignoring the 5 m ground): ' + formatValue(idealKineticEnergy) + ' J, but that would require a fall of ' + formatValue(idealDistance) + ' m.');\n      steps.push({ title: 'Check the requested  time', formula: formatValue(time) + ' s is greater than the ' + formatValue(Number(fallTime.toFixed(2))) + ' s fall time. The object has already hit the ground.' });\n      steps.push({ title: 'Why post-impact KE is unknown', formula: 'The rebound or collision behaviour is not specified, so KE after impact cannot be calculated uniquely.' });\n      steps.push({ title: 'Idealised 3-second free-fall comparison', formula: 'If the ground were ignored: KE = ½m(gt)² = ' + formatValue(idealKineticEnergy) + ' J, over ' + formatValue(idealDistance) + ' m. This does not fit the stated 5 m height.' });\n    }\n  }\n\n  return {\n    title: 'Free-fall: work and kinetic energy',\n    answer: answerLines.join('\\n'),\n    steps,\n  };\n}\n\nexport function parseFreeFallQuestion(prompt: string, previousPrompts: string[] = []): ParsedMathRequest | null {\n  const isBothFollowUp = /^(?:both|all|all of them|dono(?:\\s+(?:hi|ka|ke))?|sab(?:\\s+kuch)?)\\b[\\s.!?]*$/i.test(prompt.trim());\n  const candidates = isBothFollowUp ? [...previousPrompts].reverse() : [prompt];\n\n  for (const candidate of candidates) {\n    const describesDrop = /\\b(?:drop(?:ped|ping)?|falls?|falling|free.?fall|released\\s+from\\s+rest)\\b/i.test(candidate);\n    const asksAboutEnergyOrWork = /\\b(?:work|gravity|gravitational|kinetic|energy)\\b/i.test(candidate);\n    if (!describesDrop || !asksAboutEnergyOrWork) continue;\n\n    const massMatch = candidate.match(/\\b(\\d+(?:\\.\\d+)?)\\s*(?:kg|kilograms?|kilos?)\\b/i);\n    const heightMatch = candidate.match(/\\bheight\\s*(?:of\\s*)?(\\d+(?:\\.\\d+)?)\\s*(?:m|meters?|metres?)\\b/i)\n      || candidate.match(/\\bfrom\\s+(?:a\\s+)?(\\d+(?:\\.\\d+)?)\\s*(?:m|meters?|metres?)\\b/i);\n    const timeMatch = candidate.match(/\\b(?:after|at)\\s*(\\d+(?:\\.\\d+)?)\\s*(?:seconds?|secs?|s)\\b/i);\n    const gravityMatch = candidate.match(/\\bg\\s*(?:=|is)\\s*(\\d+(?:\\.\\d+)?)\\b/i);\n    if (!massMatch || !heightMatch) continue;\n\n    const massKg = Number(massMatch[1]);\n    const heightM = Number(heightMatch[1]);\n    const timeSeconds = timeMatch ? Number(timeMatch[1]) : null;\n    const gravity = gravityMatch ? Number(gravityMatch[1]) : 9.8;\n    if (!(massKg > 0) || !(heightM > 0) || !(gravity > 0)) continue;\n\n    return {\n      intent: 'physics',\n      expression: null,\n      equationLeft: null,\n      equationRight: null,\n      variable: 't',\n      explanation: 'Assuming release from rest, g = ' + formatValue(gravity) + ' m/s², and negligible air resistance.',\n      clarificationQuestion: null,\n      knownValues: {},\n      physics: { type: 'free_fall', massKg, heightM, timeSeconds, gravity },\n    };\n  }\n  return null;\n}" + "\n\n" + solverFix.slice(solveIndex);
}
const solveBranch = "export function solveParsedMath(parsed: ParsedMathRequest): CalculationResult {\n  if (parsed.intent === 'solve') return calculateEquation(parsed);";
if (solverFix.includes(solveBranch)) {
  solverFix = solverFix.replace(solveBranch, "export function solveParsedMath(parsed: ParsedMathRequest): CalculationResult {\n  if (parsed.intent === 'physics') return calculateFreeFall(parsed.physics);\n  if (parsed.intent === 'solve') return calculateEquation(parsed);");
} else if (!solverFix.includes("if (parsed.intent === 'physics') return calculateFreeFall(parsed.physics);")) {
  throw new Error('Could not add physics solver branch.');
}
if (!solverFix.includes("export function parseFreeFallQuestion(")) {
  const appendAt = solverFix.lastIndexOf("\nexport function makeExpressionRequest(");
  if (appendAt < 0) throw new Error('Could not append free-fall language parser.');
  const parser = [
    "export function parseFreeFallQuestion(prompt: string, previousPrompts: string[] = []): ParsedMathRequest | null {",
    "  const isBothFollowUp = /^(?:both|all|all of them|dono(?:\\\\s+(?:hi|ka|ke))?|sab(?:\\\\s+kuch)?)\\\\b[\\\\s.!?]*$/i.test(prompt.trim());",
    "  const candidates = isBothFollowUp ? [...previousPrompts].reverse() : [prompt];",
    "  for (const candidate of candidates) {",
    "    const describesDrop = /\\\\b(?:drop(?:ped|ping)?|falls?|falling|free.?fall|released\\\\s+from\\\\s+rest)\\\\b/i.test(candidate);",
    "    const asksAboutEnergyOrWork = /\\\\b(?:work|gravity|gravitational|kinetic|energy)\\\\b/i.test(candidate);",
    "    if (!describesDrop || !asksAboutEnergyOrWork) continue;",
    "    const massMatch = candidate.match(/\\\\b(\\\\d+(?:\\\\.\\\\d+)?)\\\\s*(?:kg|kilograms?|kilos?)\\\\b/i);",
    "    const heightMatch = candidate.match(/\\\\bheight\\\\s*(?:of\\\\s*)?(\\\\d+(?:\\\\.\\\\d+)?)\\\\s*(?:m|meters?|metres?)\\\\b/i) || candidate.match(/\\\\bfrom\\\\s+(?:a\\\\s+)?(\\\\d+(?:\\\\.\\\\d+)?)\\\\s*(?:m|meters?|metres?)\\\\b/i);",
    "    const timeMatch = candidate.match(/\\\\b(?:after|at)\\\\s*(\\\\d+(?:\\\\.\\\\d+)?)\\\\s*(?:seconds?|secs?|s)\\\\b/i);",
    "    const gravityMatch = candidate.match(/\\\\bg\\\\s*(?:=|is)\\\\s*(\\\\d+(?:\\\\.\\\\d+)?)\\\\b/i);",
    "    if (!massMatch || !heightMatch) continue;",
    "    const massKg = Number(massMatch[1]);",
    "    const heightM = Number(heightMatch[1]);",
    "    const timeSeconds = timeMatch ? Number(timeMatch[1]) : null;",
    "    const gravity = gravityMatch ? Number(gravityMatch[1]) : 9.8;",
    "    if (!(massKg > 0) || !(heightM > 0) || !(gravity > 0)) continue;",
    "    return { intent: 'physics', expression: null, equationLeft: null, equationRight: null, variable: 't', explanation: 'Assuming release from rest, g = ' + formatValue(gravity) + ' m/s², and negligible air resistance.', clarificationQuestion: null, knownValues: {}, physics: { type: 'free_fall', massKg, heightM, timeSeconds, gravity } };",
    "  }",
    "  return null;",
    "}"
  ].join("\n");
  solverFix = solverFix.slice(0, appendAt) + "\n" + parser + "\n" + solverFix.slice(appendAt);
}
await write(solverPath, solverFix);

// Give the language model the recent conversation so concise follow-ups such
// as "Both" are interpreted in the context of the previous question.
let workerFix = await read(workerPath);
workerFix = workerFix.replace(
  "- Keep explanation to one short sentence in Hindi/Hinglish or the language used by the user.",
  "- Keep explanation to one short sentence in Hindi/Hinglish or the language used by the user.\n- Use recent conversation messages to resolve follow-ups such as 'both', 'that one', or 'explain step 2'. If the user says 'both', answer every previously requested part together; do not ask them to choose again.\n- Do not ask a clarifying question when the user has already requested multiple quantities. State any physical assumptions and explain a genuine limitation while still answering the parts that can be calculated."
);
workerFix = workerFix.replace(
  "let body: { prompt?: unknown };",
  "let body: { prompt?: unknown; conversation?: unknown };"
);
workerFix = workerFix.replace(
  "body = JSON.parse(raw) as { prompt?: unknown };",
  "body = JSON.parse(raw) as { prompt?: unknown; conversation?: unknown };"
);
const promptLengthAnchor = "      if (prompt.length > 8_000) return json({ error: 'Question is too long.' }, 413);";
const conversationCode = [
  promptLengthAnchor,
  "",
  "      const conversation: Array<{ role: 'user' | 'assistant'; content: string }> = Array.isArray(body.conversation)",
  "        ? body.conversation.slice(-10).flatMap((entry): Array<{ role: 'user' | 'assistant'; content: string }> => {",
  "            if (!entry || typeof entry !== 'object') return [];",
  "            const item = entry as { role?: unknown; content?: unknown };",
  "            if ((item.role !== 'user' && item.role !== 'assistant') || typeof item.content !== 'string') return [];",
  "            return [{ role: item.role, content: item.content.slice(0, 3_000) }];",
  "          })",
  "        : [];"
].join("\n");
if (workerFix.includes(promptLengthAnchor) && !workerFix.includes("const conversation: Array<{ role: 'user' | 'assistant'; content: string }>")) {
  workerFix = workerFix.replace(promptLengthAnchor, conversationCode);
}
const oldMessages = [
  "            messages: [",
  "              { role: 'system', content: SYSTEM_PROMPT },",
  "              { role: 'user', content: prompt },",
  "            ],"
].join("\n");
const newMessages = [
  "            messages: [",
  "              { role: 'system', content: SYSTEM_PROMPT },",
  "              ...conversation,",
  "              { role: 'user', content: prompt },",
  "            ],"
].join("\n");
if (workerFix.includes(oldMessages)) workerFix = workerFix.replace(oldMessages, newMessages);
await write(workerPath, workerFix);

// Append scoped styles; the calculator keeps a four-column, 20-key keypad,
// while Ask Nova uses persistent, readable conversation turns.
let cssFix = await read(cssPath);
const premiumCssMarker = '/* NovaCalc conversation history, readable mobile type and reference calculator keys */';
if (!cssFix.includes(premiumCssMarker)) {
  cssFix += "\n" + "\n/* NovaCalc conversation history, readable mobile type and reference calculator keys */\n.ai-chat-screen { min-height: calc(100svh - 245px - env(safe-area-inset-bottom)); gap: 0; }\n.ai-chat-heading { flex: 0 0 auto; margin-bottom: 8px; }\n.ai-chat-heading h1 { margin-bottom: 0; }\n.ai-chat-content { flex: 1 1 auto; display: block; min-height: 210px; max-height: calc(100svh - 365px - env(safe-area-inset-bottom)); overflow-y: auto; overscroll-behavior: contain; padding: 14px 0 20px; }\n.ai-chat-thread { width: 100%; display: flex; flex-direction: column; gap: 17px; margin: 0; }\n.chat-user-bubble { max-width: 94%; padding: 13px 15px; }\n.chat-user-bubble p { font-size: 14px; line-height: 1.65; }\n.chat-assistant-turn { display: flex; flex-direction: column; gap: 10px; min-width: 0; }\n.chat-assistant-reply { align-items: flex-start; gap: 11px; font-size: 14px; line-height: 1.65; }\n.chat-assistant-reply p { margin: 1px 0 0; white-space: pre-wrap; overflow-wrap: anywhere; }\n.chat-assistant-error { color: #f0aeb6; }\n.chat-assistant-avatar { flex: 0 0 34px; width: 34px; height: 34px; border-radius: 11px; }\n.chat-result-wrap { width: 100%; padding-left: 44px; }\n.chat-result-wrap .result-card { width: 100%; }\n.ai-welcome > p { font-size: 13px; line-height: 1.55; }\n.ai-suggestion { min-height: 64px; gap: 13px; }\n.ai-suggestion-copy strong { font-size: 14px; }\n.ai-suggestion-copy small { font-size: 12px; }\n.ai-suggestion-mark { flex-basis: 38px; width: 38px; height: 38px; font-size: 11px; }\n.ai-composer { padding: 12px 11px 10px 16px; }\n.ai-composer textarea { min-height: 50px; max-height: 150px; font-size: 16px; line-height: 1.55; }\n.ai-composer textarea::placeholder { font-size: 15px; }\n.ai-voice-button, .ai-language-toggle { font-size: 12px; }\n.ai-composer-hint { font-size: 11px; margin-top: 8px; }\n.ai-status-note { font-size: 12px; line-height: 1.5; }\n.result-topline > span { font-size: 10px; }\n.result-title { font-size: 13px; }\n.answer-label { font-size: 10px; }\n.answer-value { font-size: clamp(22px, 6vw, 30px); white-space: pre-wrap; line-height: 1.5; }\n.exact-value { font-size: 11px; }\n.steps-toggle { font-size: 13px; }\n.step-title { font-size: 12px; }\n.step-formula { font-size: 13px; line-height: 1.6; }\n.step-note { font-size: 12px; line-height: 1.5; }\n.eyebrow { font-size: 10px; }\n.brand-subtitle { font-size: 9px; }\n.connection-pill { font-size: 11px; }\n.nav-item span { font-size: 10px; }\n\n/* Reference image: charcoal background, large raised circular keys and warm equals key */\nbody:has(.app-shell[data-tab=\"calculator\"]) { background: #181818; }\n.app-shell[data-tab=\"calculator\"] { background: #181818; }\n.app-shell[data-tab=\"calculator\"] .topbar { border-bottom-color: rgba(255,255,255,.08); }\n.app-shell[data-tab=\"calculator\"] .brand-mark { background: linear-gradient(145deg,#303034,#202023); border-color: rgba(255,255,255,.13); color: #f0f0f2; box-shadow: 0 5px 14px rgba(0,0,0,.4); }\n.calculator-screen { gap: 20px; }\n.calculator-screen .calculator-display { min-height: 220px; padding: 16px 6px 8px; background: transparent; border: 0; border-radius: 0; box-shadow: none; }\n.calculator-screen .display-label { display: none; }\n.calculator-screen .expression-input { min-height: 112px; padding: 22px 0 12px; text-align: right; color: #f7f7f7; font-size: clamp(42px, 11vw, 64px); letter-spacing: -1.8px; }\n.calculator-screen .expression-input::placeholder { color: #6b6b6d; font-size: 24px; }\n.calculator-screen .display-result-row { min-height: 46px; padding-top: 0; border-top: 0; justify-content: flex-end; }\n.calculator-screen .display-hint { color: #858587; text-align: right; font-size: clamp(23px, 6vw, 30px); }\n.calculator-screen .display-controls { display: none; }\n.calculator-screen .keypad-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(9px, 2.2vw, 14px); width: 100%; margin: 0 auto; }\n.calculator-screen .calc-key { height: auto; min-height: 0; aspect-ratio: 1; border-radius: 50%; border: 1px solid rgba(255,255,255,.2); background: radial-gradient(circle at 34% 22%, #65666a 0%, #4c4d51 27%, #36373a 61%, #292a2d 100%); color: #f5f5f6; font-size: clamp(22px, 5.8vw, 34px); font-weight: 500; box-shadow: inset 0 2px 3px rgba(255,255,255,.25), inset 0 -5px 9px rgba(0,0,0,.4), 0 6px 12px rgba(0,0,0,.5); transition: transform .12s ease, filter .12s ease; }\n.calculator-screen .calc-key:not(.number), .calculator-screen .calc-key.operator, .calculator-screen .calc-key.utility { background: radial-gradient(circle at 34% 22%, #65666a 0%, #4c4d51 27%, #36373a 61%, #292a2d 100%); border-color: rgba(255,255,255,.2); color: #f5f5f6; font-size: clamp(22px, 5.8vw, 34px); }\n.calculator-screen .calc-key.utility { font-size: clamp(17px, 4.4vw, 24px); }\n.calculator-screen .calc-key.key-equals, .calculator-screen .calc-key.equals { background: radial-gradient(circle at 34% 22%, #f0d0bd 0%, #d8b4a0 60%, #b9917e 100%); border-color: rgba(255,235,222,.5); color: #fff; font-size: clamp(28px, 6vw, 36px); box-shadow: inset 0 2px 3px rgba(255,255,255,.38), inset 0 -4px 8px rgba(99,63,48,.22), 0 6px 12px rgba(0,0,0,.4); }\n.calculator-screen .calc-key:active { transform: scale(.96); filter: brightness(1.12); background: radial-gradient(circle at 34% 22%, #77787c 0%, #505155 67%, #303135 100%); }\n.calculator-screen .calc-key.key-equals:active { background: radial-gradient(circle at 34% 22%, #f7ddce 0%, #d8b4a0 70%, #b9917e 100%); }\n@media (max-width: 380px) {\n  .ai-chat-content { max-height: calc(100svh - 340px - env(safe-area-inset-bottom)); }\n  .chat-result-wrap { padding-left: 0; }\n  .calculator-screen .calculator-display { min-height: 190px; }\n  .calculator-screen .calc-key { font-size: 24px; }\n}\n@media (prefers-reduced-motion: reduce) {\n  .ai-chat-screen, .ai-suggestion, .ai-send-button, .calculator-screen .calc-key { animation: none; transition: none; }\n}\n" + "\n";
}
await write(cssPath, cssFix);
console.log('Applied persistent Ask Nova thread, conversation-aware follow-ups, free-fall physics and reference calculator styling.');
