// Takes the ground and the physics (§5 and §6) out of the Klomper's own page, so the drawing on this page runs the very same solver.
//   npm run physics [path to the klomper repo, default ../klomper]
// The result is committed. Run it again after the physics of the Klomper has changed, then npm test.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), repo = path.resolve(process.argv[2] || path.join(root, '../klomper')), page = fs.readFileSync(path.join(repo, 'index.html'), 'utf8'), from = page.indexOf('// §5 THE GROUND'), to = page.indexOf('// §7 LAYERS & INPUT');
if (from < 0 || to < from) throw new Error(`${repo}/index.html has no §5 and §6 where they should be`);
const { version } = JSON.parse(fs.readFileSync(path.join(repo, 'package.json'), 'utf8'));
fs.writeFileSync(path.join(root, 'assets/js/klomper-physics.js'), `// Taken by scripts/take-physics.mjs from the Klomper ${version}, https://github.com/TimelessP/klomper (MIT licence, Timeless Prototype).\n// Do not edit it here: change it there, and take it again.\n${page.slice(from, to).replace(/\/\/ =+\s*$/, '').trimEnd()}\nexport { SIM, LAND, RIG, NOISE };\n`); console.log(`took the physics of Klomper ${version}`);
