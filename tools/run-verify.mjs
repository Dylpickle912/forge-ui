/**
 * Compiles and runs the calendar-system checks in `tools/verify-systems.ts`.
 *
 *     npm run verify:calendars
 *
 * The date maths is deliberately free of Angular and of the DOM, so it can be checked as the
 * plain arithmetic it is rather than through a browser. This script does the small amount of
 * plumbing that needs: compile to CommonJS into a scratch directory, and stand in for the
 * `@forge-ui` path alias so the showcase's Harptos calendar resolves at runtime.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const OUT = '.verify-out';
// Run the compiler through node rather than through npx: a .cmd shim cannot be spawned
// without a shell on Windows, and this needs no shell at all.
const tsc = path.join('node_modules', 'typescript', 'bin', 'tsc');
execFileSync(process.execPath, [tsc, '-p', 'tsconfig.verify.json'], { stdio: 'inherit' });

fs.writeFileSync(path.join(OUT, 'package.json'), JSON.stringify({ type: 'commonjs' }));

const shim = path.join(OUT, 'node_modules', '@forge-ui');
fs.mkdirSync(shim, { recursive: true });
fs.writeFileSync(path.join(shim, 'package.json'), JSON.stringify({ name: '@forge-ui', main: 'index.js' }));
fs.writeFileSync(
	path.join(shim, 'index.js'),
	[
		'// Stands in for the path alias so the compiled showcase file resolves at runtime.',
		"module.exports = Object.assign({},",
		"  require('../../apps/forge-ui/src/lib/brain/calendar-system/brn-calendar-system.js'),",
		"  require('../../apps/forge-ui/src/lib/brain/calendar-system/brn-gregorian-calendar.js'),",
		');',
		'',
	].join('\n'),
);

execFileSync(process.execPath, [path.join(OUT, 'tools', 'verify-systems.js')], { stdio: 'inherit' });
