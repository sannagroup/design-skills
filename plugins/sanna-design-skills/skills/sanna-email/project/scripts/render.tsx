// Renders one email to a standalone HTML file with example data, for a look in a browser.
//   npx tsx scripts/render.tsx emails/<name>.tsx                 → out/<name>.html
//   npx tsx scripts/render.tsx emails/<name>.tsx out/x.html      → that file
// Emails are always light, so there is one file. Images load from https://www.sanna.no/email/horizon.
import { render } from 'react-email';
import { mkdirSync, writeFileSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';

// Example values for the usual props. Any other prop shows its PreviewProps value, e.g. {{{invoice_due_date}}}.
const example: Record<string, string> = {
  firstName: 'Kari',
  companyName: 'Fjordlys Rådgivning AS',
  organizationNumber: '912345678',
};

async function main() {
  const args = process.argv.slice(2);
  const [file, outArg] = args.filter((a) => !a.startsWith('--'));
  if (!file) {
    console.error('Usage: npx tsx scripts/render.tsx emails/<name>.tsx [out/<name>.html]');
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
  writeFileSync(out, await render(<Email {...props} />));
  console.log('✓ wrote', out);
}
main();
