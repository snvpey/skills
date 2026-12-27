#!/usr/bin/env node
// Installe en une fois les plugins, skills et MCP de Claude Code.
// Windows, Mac et Linux. Relancer le script ne reinstalle pas ce qui est deja la.
//
//   node installer-skills.mjs --essai       montre ce qui serait fait, sans rien installer
//   node installer-skills.mjs               installe tout
//   node installer-skills.mjs --essentiel   seulement le noyau du guide projet
//   node installer-skills.mjs --sans ecc,coreyhaines31/marketingskills
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, mkdirSync, readdirSync, cpSync, rmSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join, basename, dirname } from 'node:path';

// ---------- a modifier pour faire evoluer ton setup ----------

// plugin : [nom@marketplace, adresse de la marketplace, essentiel]
const PLUGINS = [
  ['ponytail@ponytail', 'DietrichGebert/ponytail', true],
  ['mattpocock-skills@claude-plugins-official', 'anthropics/claude-plugins-official', true],
  ['claude-code-setup@claude-plugins-official', 'anthropics/claude-plugins-official', true],
  ['impeccable@impeccable', 'pbakaus/impeccable', true],
  ['genjutsu@genjutsu', 'AThevon/genjutsu', true],
  ['egm@egm', 'google/elephant-goldfish-model', false],
  ['ecc@ecc', 'affaan-m/ECC', false],
  ['unslop@heydamir', 'heydamir/unslop', false],
  ['ui-ux-pro-max@ui-ux-pro-max-skill', 'nextlevelbuilder/ui-ux-pro-max-skill', false],
  ['humanizer@humanizer', 'blader/humanizer', false],
  ['watch@claude-video', 'bradautomates/claude-video', false],
  ['claude-seo@agricidaniel-claude-seo', 'AgriciDaniel/claude-seo', false],
  ['awwwards@awwwards-skill', 'https://github.com/SandroHub013/awwwards-skill.git', false],
  ['understand-anything@understand-anything', 'Lum1104/Understand-Anything', false],
  ['cli-anything@cli-anything', 'HKUDS/CLI-Anything', false],
];

// "version" fige un commit deja verifie. Sans elle, la derniere version est prise.
const SKILLS = [
  { depot: 'Melvynx/shared-skills', essentiel: true,
    skills: 'ameliore-systeme anti-vibecode better' },
  { depot: 'Nutlope/hallmark', essentiel: true,
    skills: 'hallmark' },
  { depot: 'cloudflare/security-audit-skill', essentiel: true,
    skills: 'security-audit' },
  { depot: 'erkamyaman/unslop-anything', essentiel: true, version: '3073ee6215b0e766182455125ae1a1ec05e4e4ee',
    skills: 'unslop-anything' },
  { depot: 'emilkowalski/skills', essentiel: false,
    skills: 'animate-expo animation-vocabulary apple-design ask-emil ask-sonner break-ui choreograph emil-design-eng fix-layout-shift gestures improve-animations learn-taste mobile-native pick-ui-library prototype write-swift' },
  { depot: 'coreyhaines31/marketingskills', essentiel: false,
    skills: 'ab-testing ad-creative ads ai-seo analytics aso attribution churn-prevention co-marketing cold-email community-marketing competitor-profiling competitors content-strategy conversion-tracking copy-editing copywriting cro customer-research directory-submissions emails events free-tools image influencer-marketing launch lead-magnets link-building marketing-council marketing-ideas marketing-loops marketing-plan marketing-psychology offers onboarding paywalls popups pricing product-marketing programmatic-seo prospecting public-relations referrals reverse-engineer-marketing revops sales-enablement schema seo-audit signup site-architecture sms social video' },
  { depot: 'greensock/gsap-skills', essentiel: false, version: 'aed9cfd3277740755f6bfc1155c7aa645403b760',
    skills: 'gsap-core gsap-frameworks gsap-performance gsap-plugins gsap-react gsap-scrolltrigger gsap-timeline gsap-utils' },
  { depot: 'cloudai-x/threejs-skills', essentiel: false, version: '9dd1234d3a3bbc23be6d0d46bce63c2962b940c6',
    skills: 'threejs-animation threejs-asset-pipeline threejs-audio threejs-exporters threejs-fundamentals threejs-geometry threejs-interaction threejs-labels threejs-lighting threejs-loaders threejs-materials threejs-performance threejs-physics threejs-postprocessing threejs-react-three-fiber threejs-shaders threejs-textures threejs-webxr' },
  { depot: 'superdesigndev/superdesign-skill', essentiel: false, version: 'f9f05cd988c247dce6c072eaf9ac6b162f2ffc4b',
    skills: 'superdesign' },
  { depot: 'wrong-nebula/sculta', essentiel: false, version: '1c43ab1ed3bb613529f3b2ba2b8e09e61aabb2d6',
    skills: 'sculta' },
  { depot: 'NiazMorshed2007/reanimate', essentiel: false,
    skills: 'reanimate' },
  { depot: 'lucasmarkes/hairline', essentiel: false,
    skills: 'hairline-adopt hairline-create' },
  { depot: 'vercel-labs/agent-desktop', essentiel: false,
    skills: 'agent-desktop' },
  { depot: 'vercel-labs/ui', essentiel: false,
    skills: 'ui-sdk' },
];

const win = process.platform === 'win32';
const MCP = [
  { nom: 'sculta', args: ['--scope', 'user', 'sculta', '--', ...(win ? ['cmd', '/c'] : []), 'npx', '-y', '-p', 'sculta-3d@0.5.0', 'sculta-mcp'] },
  { nom: 'manyfast', args: ['--transport', 'http', '--scope', 'user', 'manyfast', 'https://api.manyfast.io/mcp'] },
  { nom: 'monid', args: ['--transport', 'http', '--scope', 'user', 'monid', 'https://mcp.monid.ai/v1'] },
];

// ---------- fonctionnement ----------

const argv = process.argv.slice(2);
const essai = argv.includes('--essai'), noyau = argv.includes('--essentiel');
const i = argv.indexOf('--sans');
const sans = i < 0 ? [] : (argv[i + 1] || '').split(',').map(x => x.trim()).filter(Boolean);
const inconnu = argv.filter((a, k) => !['--essai', '--essentiel', '--sans'].includes(a) && !(i >= 0 && k === i + 1));
if (inconnu.length || (i >= 0 && !sans.length)) {
  console.error(`Option non reconnue ou incomplete : ${inconnu.join(' ') || '--sans'}\nOptions : --essai, --essentiel, --sans nom1,nom2`);
  process.exit(1);
}

// un .cmd (installation par npm sous Windows) ne se lance qu'a travers le shell
const run = (cmd, args, opt = {}) => spawnSync(cmd, args, { encoding: 'utf8', timeout: 300000, shell: cmd.endsWith('.cmd'), ...opt });
const ok = r => !r.error && r.status === 0;
const erreur = r => (r.error?.message || r.stderr || r.stdout || 'erreur inconnue').trim().split('\n').slice(-2).join(' ');
const bilan = { ajoute: [], deja: [], echec: [] };
const note = (etat, nom, detail = '') => {
  bilan[etat].push(detail ? `${nom} : ${detail}` : nom);
  console.log(`  ${{ ajoute: essai ? 'a installer' : 'installe   ', deja: 'deja la    ', echec: 'ECHEC      ' }[etat]}  ${nom}${detail ? ' : ' + detail : ''}`);
};

const claude = ['claude', join(homedir(), '.local', 'bin', win ? 'claude.exe' : 'claude'), ...(win ? ['claude.cmd'] : [])].find(c => ok(run(c, ['--version'])));
if (!claude) { console.error('Claude Code est introuvable. Installe-le (https://claude.com/claude-code), puis relance ce script.'); process.exit(1); }
if (!ok(run('git', ['--version']))) { console.error('Git est introuvable. Installe-le (https://git-scm.com), puis relance ce script.'); process.exit(1); }

const garde = (nom, depot, essentiel) => (!noyau || essentiel) && !sans.some(s => [nom, nom.split('@')[0], depot].includes(s));

console.log('\nPlugins');
const lus = run(claude, ['plugin', 'list', '--json']);
let presents = [];
try { presents = JSON.parse(lus.stdout).map(p => p.id); } catch { presents = (lus.stdout || '').match(/[\w.-]+@[\w.-]+/g) || []; }
const marches = new Map();
for (const [nom, depot, essentiel] of PLUGINS) {
  if (!garde(nom, depot, essentiel)) continue;
  if (presents.includes(nom)) { note('deja', nom); continue; }
  if (essai) { note('ajoute', nom); continue; }
  if (!marches.has(depot)) marches.set(depot, run(claude, ['plugin', 'marketplace', 'add', depot]));
  const r = run(claude, ['plugin', 'install', nom, '--scope', 'user']);
  ok(r) ? note('ajoute', nom) : note('echec', nom, erreur(ok(marches.get(depot)) ? r : marches.get(depot)));
}

console.log('\nSkills');
const cible = join(homedir(), '.claude', 'skills');
const tmp = mkdtempSync(join(tmpdir(), 'skills-'));
// retrouve le dossier skills/<nom>/SKILL.md, ou qu'il soit range dans le depot
function trouver(dir, nom, prof = 0) {
  if (prof > 5) return null;
  if (basename(dir) === nom && basename(dirname(dir)) === 'skills' && existsSync(join(dir, 'SKILL.md'))) return dir;
  for (const d of readdirSync(dir, { withFileTypes: true })) {
    if (!d.isDirectory() || d.name === 'node_modules' || d.name.startsWith('.')) continue;
    const t = trouver(join(dir, d.name), nom, prof + 1);
    if (t) return t;
  }
  return null;
}
try {
  for (const s of SKILLS) {
    if (!garde(s.depot, s.depot, s.essentiel)) continue;
    const noms = s.skills.split(' ').filter(n => !sans.includes(n));
    const manque = noms.filter(n => !existsSync(join(cible, n, 'SKILL.md')));
    noms.filter(n => !manque.includes(n)).forEach(n => note('deja', n));
    if (!manque.length) continue;
    if (essai) { manque.forEach(n => note('ajoute', n)); continue; }
    const dir = join(tmp, s.depot.replace('/', '_'));
    mkdirSync(dir);
    let r;
    for (const a of [['init', '-q'], ['fetch', '-q', '--depth', '1', `https://github.com/${s.depot}.git`, s.version || 'HEAD'], ['checkout', '-q', 'FETCH_HEAD']]) {
      r = run('git', a, { cwd: dir });
      if (!ok(r)) break;
    }
    if (!ok(r)) { manque.forEach(n => note('echec', n, erreur(r))); continue; }
    for (const n of manque) {
      const src = trouver(dir, n);
      if (!src) { note('echec', n, `absent du depot ${s.depot}`); continue; }
      try { mkdirSync(cible, { recursive: true }); cpSync(src, join(cible, n), { recursive: true }); note('ajoute', n); }
      catch (e) { note('echec', n, e.message); }
    }
  }
} finally { rmSync(tmp, { recursive: true, force: true }); }

console.log('\nMCP');
for (const m of MCP) {
  if (noyau || sans.includes(m.nom)) continue;
  if (ok(run(claude, ['mcp', 'get', m.nom]))) { note('deja', m.nom); continue; }
  if (essai) { note('ajoute', m.nom); continue; }
  const r = run(claude, ['mcp', 'add', ...m.args]);
  ok(r) ? note('ajoute', m.nom) : note('echec', m.nom, erreur(r));
}

console.log(`\n${essai ? 'A installer' : 'Installes'} : ${bilan.ajoute.length}. Deja la : ${bilan.deja.length}. Echecs : ${bilan.echec.length}.`);
if (bilan.echec.length) { console.log('A revoir :\n- ' + bilan.echec.join('\n- ')); process.exitCode = 1; }
if (!essai && bilan.ajoute.length) console.log("Redemarre Claude Code. Tape /mcp pour connecter manyfast et monid s'ils viennent d'etre ajoutes.");
