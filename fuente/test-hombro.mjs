import { createCase, ask, closeAnamnesis, runTest, toggleHyp, debrief, HYP } from './src/hombro/caso.js';
const show=(c,l)=>console.log(l.padEnd(18), HYP.map(h=>`${h.short} ${Math.round(c.probs[h.id]*100)}`).join('  '));
let c=createCase(); show(c,'previo');
['mec','lev','antes','irr','red','rx','obj','cue','adorm'].forEach(q=>ask(c,q)); show(c,'tras anamnesis'); closeAnamnesis(c);
toggleHyp(c,'mr');toggleHyp(c,'sub');toggleHyp(c,'ax');
for(const t of ['erl','arc','rep','spur','delt','cross','drop']){runTest(c,t); show(c,'+'+t)}
c.dx='mr';c.plan=['deriv','ej','edu'];const d=debrief(c);console.log(d.score+'/'+d.total);d.items.forEach(i=>console.log(i.ok?'✓':'✕',i.label,'|',i.detail));
c=createCase();['noc','trat','enf','dom'].forEach(q=>ask(c,q));show(c,'anamnesis pobre');closeAnamnesis(c);toggleHyp(c,'sub');
for(const t of ['neer','jobe','irl','ultt']){runTest(c,t)} show(c,'pruebas pobres');c.dx='sub';c.plan=['inf','cab','rx'];const e=debrief(c);console.log(e.score+'/'+e.total);e.items.forEach(i=>console.log(i.ok?'✓':'✕',i.label,'|',i.detail));
