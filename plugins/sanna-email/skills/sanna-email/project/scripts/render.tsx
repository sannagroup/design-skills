// Renders one email to a standalone HTML file with example data, for a look in a browser.
//   npx tsx scripts/render.tsx emails/<name>.tsx                 → out/<name>.html
//   npx tsx scripts/render.tsx emails/<name>.tsx out/x.html      → that file
//   add --dark                                                   → also out/<name>-dark.html, the dark design forced on
// The forced-dark copy turns every `@media (prefers-color-scheme:dark)` rule into `@media all`, so any browser shows
// the dark design without switching the computer to dark mode. Images load from https://www.sanna.no/email/horizon.
import { render } from 'react-email';
import { mkdirSync, writeFileSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';

// Example values for the usual props. Any other prop shows its PreviewProps value, e.g. {{{invoice_due_date}}}.
const example: Record<string, string> = {
  firstName: 'Kari',
  companyName: 'Fjordlys Rådgivning AS',
  organizationNumber: '912345678',
};

/** The dark design, forced on: what Apple Mail shows on a device in dark mode. */
function forceDark(html: string): { html: string; rules: number } {
  let rules = 0;
  const out = html
    .replace(/@media\s*\(\s*prefers-color-scheme\s*:\s*dark\s*\)\s*and\s*/g, () => (rules++, '@media all and '))
    .replace(/@media\s*\(\s*prefers-color-scheme\s*:\s*dark\s*\)/g, () => (rules++, '@media all'));
  return { html: out, rules };
}

async function main() {
  const args = process.argv.slice(2);
  const dark = args.includes('--dark');
  const [file, outArg] = args.filter((a) => !a.startsWith('--'));
  if (!file) {
    console.error('Usage: npx tsx scripts/render.tsx emails/<name>.tsx [out/<name>.html] [--dark]');
    process.exit(1);
  }
  const Email = (await import(resolve(file))).default;
  if (typeof Email !== 'function') {
    console.error(`✗ ${file} has no default export. Export the email component as default.`);
    process.exit(1);
  }
  const preview: Record<string, unknown> = Email.PreviewProps ?? example;
  const props = Object.fromEntries(Object.keys(preview).map((k) => [k, example[k] ?? preview[k]]));
  const out = outArg ?? `out/${basename(file).replace(/\.tsx?$/, '')}.html`;
  mkdirSync(dirname(out), { recursive: true });
  const html = await render(<Email {...props} />);
  writeFileSync(out, html);
  console.log('✓ wrote', out);
  if (dark) {
    const { html: d, rules } = forceDark(html);
    const darkOut = out.replace(/\.html?$/, '') + '-dark.html';
    writeFileSync(darkOut, d);
    console.log(rules ? `✓ wrote ${darkOut} (dark design forced on, ${rules} media rules)` : `! wrote ${darkOut}, but found no prefers-color-scheme rules: is this a Horizon email?`);
  }
}
main();
