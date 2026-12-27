#!/usr/bin/env node
// Cherche et installe des skills du catalogue, un par un.
//   npx github:snvpey/skills chercher pdf
//   npx github:snvpey/skills ajouter pdf copywriting
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const [action, ...mots] = process.argv.slice(2);
const tout = JSON.parse(readFileSync(new URL('skills.json', import.meta.url), 'utf8')).filter(s => s.t !== 'mcp');
const plat = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const win = process.platform === 'win32';
const aide = "Utilisation :\n  chercher <mots>   trouve des skills par nom ou par usage\n  ajouter <noms>    installe un ou plusieurs skills\nSi un nom existe dans plusieurs sources, precise-la : ajouter content-strategy@searchfit-seo";

if (action === 'chercher' && mots.length) {
  const m = plat(mots.join(' ')).split(/\s+/);
  const l = tout.filter(s => m.every(w => plat(`${s.n} ${s.s} ${s.d}`).includes(w)));
  for (const s of l.slice(0, 40)) console.log(`\n${s.n}  (${s.s})${s.x || s.g ? '' : '  [pas installable ici]'}\n  ${s.d}`);
  console.log(l.length ? `\n${l.length} trouve(s)${l.length > 40 ? ', 40 affiches' : ''}. Pour installer : ajouter <nom>` : 'Aucun skill trouve. Essaie un autre mot.');
} else if (action === 'ajouter' && mots.length) {
  const cmds = [], vus = new Set();
  const une = (cle, c) => { if (!vus.has(cle)) { vus.add(cle); cmds.push(c); } };
  for (const mot of mots) {
    const [nom, source] = mot.split('@');
    const l = tout.filter(s => s.n === nom && (!source || s.s === source) && (s.x || s.g));
    // le meme skill peut venir du compte et d'un plugin : ce n'est pas un vrai choix
    const choix = [...new Map(l.map(s => [s.x || s.g[0], s])).values()];
    if (!choix.length) { console.error(`${mot} : introuvable ou pas installable ici.`); process.exit(1); }
    if (choix.length > 1) { console.error(`${nom} existe dans plusieurs sources. Choisis :\n` + choix.map(s => `  "${nom}@${s.s}"  ${s.d}`).join('\n')); process.exit(1); }
    const s = choix[0];
    if (s.x) une(s.x + nom, [win ? 'npx.cmd' : 'npx', '-y', 'skills@1.12.2', 'add', s.x, '--skill', nom, '-g', '-a', 'claude-code', '-y', '--copy', '--no-telemetry']);
    else { console.log(`${nom} fait partie du plugin ${s.g[0].split('@')[0]}, qui sera installe en entier.`); une(s.g[1], ['claude', 'plugin', 'marketplace', 'add', s.g[1]]); une(s.g[0], ['claude', 'plugin', 'install', s.g[0], '--scope', 'user']); }
  }
  let rates = 0;
  for (const [c, ...a] of cmds) {
    console.log(`\n> ${c} ${a.join(' ')}`);
    // les valeurs viennent de skills.json, jamais du texte tape
    const r = spawnSync(c, a, { stdio: 'inherit', shell: win });
    if (r.error || r.status) rates++;
  }
  console.log(rates ? `\n${rates} commande(s) en echec, voir au-dessus.` : '\nTermine. Redemarre Claude Code.');
  process.exitCode = rates ? 1 : 0;
} else console.log(aide);
