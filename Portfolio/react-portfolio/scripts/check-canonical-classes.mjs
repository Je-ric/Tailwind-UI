import { readFile, writeFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, join } from 'node:path';
import { __unstable__loadDesignSystem } from 'tailwindcss';

const root = fileURLToPath(new URL('../', import.meta.url));
const theme = await readFile(fileURLToPath(import.meta.resolve('tailwindcss/theme.css')), 'utf8');
const design = await __unstable__loadDesignSystem(theme + '\n@tailwind utilities;');
const shouldWrite = process.argv.includes('--write');
let changes = 0;
async function scan(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
        const path = join(directory, entry.name);
        if (entry.isDirectory()) { await scan(path); continue; }
        if (!/\.(jsx|tsx|html)$/.test(entry.name)) continue;
        const source = await readFile(path, 'utf8');
        const updated = source.replace(/className=("[^"]*"|\{`[^`]*`\})/g, attribute => {
            return attribute.replace(/[^\s"`{}]+/g, candidate => {
                if (candidate.startsWith('className=') || candidate.includes('$')) return candidate;
                const [canonical] = design.canonicalizeCandidates([candidate], { rem: 16 });
                if (!canonical || canonical === candidate) return candidate;
                changes++;
                console.log(`${path.slice(root.length)}: ${candidate} -> ${canonical}`);
                return canonical;
            });
        });
        if (shouldWrite && updated !== source) await writeFile(path, updated);
    }
}
await scan(resolve(root, 'src'));
console.log(`${changes} canonical class suggestions ${shouldWrite ? 'applied' : 'remaining'}.`);
if (changes && !shouldWrite) process.exitCode = 1;
