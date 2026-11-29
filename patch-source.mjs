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


const diagnosticFiles = [
  'ai-scientific-calculator/src/lib/solver.ts',
  'ai-scientific-calculator/public/manifest.webmanifest',
  'ai-scientific-calculator/vite.config.ts',
  'ai-scientific-calculator/package.json',
  'ai-scientific-calculator/public/sw.js'
];
for (const file of diagnosticFiles) {
  try { console.log('NOVACALC_DIAG_FILE ' + file + '\\n' + (await read(file)).slice(0, 12000)); }
  catch (error) { console.log('NOVACALC_DIAG_MISSING ' + file + ' ' + String(error)); }
}
const appSource = await read(appPath);
for (const marker of ['const runAI', 'async function runAI', 'function runAI', 'setQuestion(', 'solveEquations', 'serviceWorker', 'registerSW']) {
  const index = appSource.indexOf(marker);
  if (index >= 0) console.log('NOVACALC_DIAG_APP ' + marker + '\\n' + appSource.slice(Math.max(0,index-700), Math.min(appSource.length,index+3800)));
}


const diagnosticSnapshot = {};
for (const file of [
  'ai-scientific-calculator/src/lib/solver.ts',
  'ai-scientific-calculator/public/manifest.webmanifest',
  'ai-scientific-calculator/vite.config.ts',
  'ai-scientific-calculator/package.json',
  'ai-scientific-calculator/public/sw.js'
]) {
  try { diagnosticSnapshot[file] = await read(file); }
  catch (error) { diagnosticSnapshot[file] = 'MISSING: ' + String(error); }
}
const appSourceForDiagnostics = await read(appPath);
const appExcerpts = {};
for (const marker of [
  'const runAI','async function runAI','function runAI',
  'const solveQuestion','function solveQuestion','setQuestion(',
  'solveEquations','virtual:pwa-register','registerSW'
]) {
  const index = appSourceForDiagnostics.indexOf(marker);
  if (index >= 0) appExcerpts[marker] = appSourceForDiagnostics.slice(
    Math.max(0,index-1000), Math.min(appSourceForDiagnostics.length,index+5500)
  );
}
diagnosticSnapshot['App.tsx excerpts'] = appExcerpts;
await write('ai-scientific-calculator/public/__diag.json', JSON.stringify(diagnosticSnapshot, null, 2));
