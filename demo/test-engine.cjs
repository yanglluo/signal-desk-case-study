const assert = require('node:assert/strict');
const fs = require('node:fs');
const html = fs.readFileSync(require('node:path').join(__dirname, 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const engineCode = script.split('window.demoEngine=')[0];
const e = new Function(engineCode + '\nreturn {normalize,check,initial,intake,decide,eligible,fixtures,workspace};')();
const s = e.intake(e.initial(), e.fixtures);
const replay = e.intake(s, e.fixtures);
const corrected = e.decide(s,'B','approve','Neutral');
const blocked = e.decide(s,'D','approve','Positive');
const absent = e.decide(s,'C','approve','Neutral');
const foreign = e.intake(s,[{...e.fixtures[0],workspace:'another-workspace'}]);
const rejected = e.decide(corrected,'B','reject','Neutral');
const checks = [
 ['tracking-parameter normalization',()=>assert.equal(e.normalize(e.fixtures[0].url),e.normalize(e.fixtures[1].url))],
 ['6 arrivals, 5 candidates, 1 repeat',()=>assert.deepEqual([s.events,s.rows.length,s.duplicates],[6,5,1])],
 ['replay does not create candidates',()=>assert.deepEqual([replay.rows.length,replay.duplicates],[5,7])],
 ['report initially empty',()=>assert.equal(e.eligible(s).length,0)],
 ['explicit human correction wins without mutating suggestion',()=>assert.deepEqual([corrected.rows.find(r=>r.id==='B').suggestion.label,e.eligible(corrected)[0].label],['Negative','Neutral'])],
 ['bad quote cannot be approved',()=>assert.equal(e.eligible(blocked).length,0)],
 ['missing body cannot be approved',()=>assert.equal(e.eligible(absent).length,0)],
 ['foreign-workspace fixture omitted by simulated filter',()=>assert.equal(foreign.events,s.events)],
 ['rejecting an item removes it from report',()=>assert.equal(e.eligible(rejected).length,0)],
 ['replay preserves human approval',()=>assert.equal(e.eligible(e.intake(corrected,e.fixtures)).length,1)]
];
for (const [name,check] of checks){check();console.log('PASS '+name);}
console.log(checks.length+' synthetic engine checks passed. These are demo-only results, not production tests.');
