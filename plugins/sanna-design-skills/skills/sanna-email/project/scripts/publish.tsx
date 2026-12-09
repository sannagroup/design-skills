// Exports an email for Resend, and (only when asked) creates or updates the Resend template.
//
//   npx tsx scripts/publish.tsx <name>                          dry run (the default) for any emails/<name>.tsx: writes
//                                                               out/resend/<name>.html, .txt and ASCII copies
//                                                               .mcp.html/.mcp.txt for the Resend MCP. Never contacts Resend.
//   RESEND_API_KEY=… npx tsx scripts/publish.tsx <name> --create    creates a NEW code template (a draft); prints its id
//   RESEND_API_KEY=… npx tsx scripts/publish.tsx <name> --update    PATCHes html + text of the template with the registry id
//   add --publish to --create or --update                          also publishes it, so senders get the new version
//
// --create and --update need an entry in scripts/registry.ts (subject, sender, variables). Every mode refuses HTML whose images are not on https:// (Resend can't reach
// local or relative files), so render with the default hosted art, not HORIZON_ASSETS=horizon.
import { render } from 'react-email';
import { createElement } from 'react';
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { templates, type TemplateEntry } from './registry';

const args = process.argv.slice(2);
const name = args.find((a) => !a.startsWith('--'));
const create = args.includes('--create');
const update = args.includes('--update');
const publish = args.includes('--publish');
const dryRun = args.includes('--dry-run') || (!create && !update);
const apiKey = process.env.RESEND_API_KEY;

const emailFile = name ? resolve('emails', `${name}.tsx`) : '';
const usage = () => {
  const emails = existsSync('emails') ? readdirSync('emails').filter((f) => f.endsWith('.tsx')).map((f) => f.slice(0, -4)) : [];
  console.error('Usage: npx tsx scripts/publish.tsx <name> [--create | --update] [--publish]   (run it in the working folder)');
  console.error(`  registered (all modes): ${Object.keys(templates).join(', ') || '(none)'}`);
  const unregistered = emails.filter((e) => !templates[e]);
  if (unregistered.length) console.error(`  not registered (dry run only): ${unregistered.join(', ')}`);
};
if (!name || (!templates[name] && !existsSync(emailFile))) {
  usage();
  if (name) console.error(`✗ There is no emails/${name}.tsx and no "${name}" in scripts/registry.ts.`);
  process.exit(1);
}
if (!templates[name] && !dryRun) {
  console.error(`✗ "${name}" is not in scripts/registry.ts. --create and --update need its subject, sender and variables there.`);
  process.exit(1);
}
if (create && update) {
  console.error('✗ Use --create (a new template) or --update (the template with the registry id), not both.');
  process.exit(1);
}
if (publish && dryRun) {
  console.error('✗ --publish needs --create or --update.');
  process.exit(1);
}
if (!dryRun && !apiKey) {
  console.error('✗ Set RESEND_API_KEY (your own key, exported in the shell, never pasted into a chat), or run without flags for a dry run and publish with the Resend MCP.');
  process.exit(1);
}

async function main() {
  let entry: TemplateEntry | undefined = templates[name!];
  if (!entry) {
    // Dry run of an email that isn't registered yet: render it with its own PreviewProps, no Resend metadata.
    const email = (await import(emailFile)).default;
    if (typeof email !== 'function') {
      console.error(`✗ emails/${name}.tsx has no default export. Export the email component as default.`);
      process.exit(1);
    }
    entry = { email, meta: { name: name!, alias: name!, from: 'Hei <hei@mail.sanna.co>', subject: '(not registered)', replyTo: ['hei@sanna.co'], variables: [] } };
    console.warn(`! "${name}" is not in scripts/registry.ts yet. This dry run works; add an entry (subject, variables) before --create.`);
  }
  const { id, email, props, meta } = entry;
  const registered = Boolean(templates[name!]);
  const element = createElement(email, props ?? email.PreviewProps ?? {});
  const html = await render(element);

  // Every image must be hosted on https:// before anything goes to Resend (relative, /static/ and file: paths break).
  const local = [...html.matchAll(/<img\b[^>]*?\ssrc="([^"]*)"/g)].map((m) => m[1]).filter((src) => !src.startsWith('https://'));
  if (local.length) {
    console.error(`✗ ${local.length} image(s) are not on https://, e.g. ${local[0]}`);
    console.error('  Unset HORIZON_ASSETS (the layout then uses https://www.sanna.no/email/horizon) and run again.');
    process.exit(1);
  }

  // The old autumn hero (and the rest of the pre-Horizon art) lives on resend-attachments.s3.amazonaws.com. Horizon has no hero.
  const legacy = [...html.matchAll(/<img\b[^>]*?\ssrc="([^"]*)"/g)].map((m) => m[1]).filter((src) => src.includes('resend-attachments.s3.amazonaws.com'));
  if (legacy.length) {
    console.error(`✗ ${legacy.length} old pre-Horizon image(s), e.g. ${legacy[0]}`);
    console.error('  Horizon has no hero image. Remove it; the card comes straight after the logo.');
    process.exit(1);
  }

  // The plain-text render uppercases headings, which turns {{{first_name}}} into the reserved {{{FIRST_NAME}}}.
  const text = (await render(element, { plainText: true })).replace(
    /\{\{\{([A-Z_]+)\}\}\}/g,
    (_m, key: string) => `{{{${key.toLowerCase()}}}}`,
  );

  // Placeholders used in the email but not declared in the registry get no fallback in Resend.
  const declared = new Set(meta.variables.map((v) => v.key));
  const used = [...new Set([...html.matchAll(/\{\{\{([a-z0-9_]+)\}\}\}/g)].map((m) => m[1]))];
  const undeclared = used.filter((k) => !declared.has(k));
  if (undeclared.length && registered) console.warn(`! Not declared in registry variables: ${undeclared.join(', ')}`);

  if (dryRun) {
    mkdirSync('out/resend', { recursive: true });
    writeFileSync(`out/resend/${name}.html`, html);
    writeFileSync(`out/resend/${name}.txt`, text);
    // ASCII copies (non-ASCII as &#NNN;, shorter invisible preview padding), safe to paste into a Resend MCP tool call.
    const ascii = (t: string, isHtml: boolean) =>
      t
        .replace(/[ ​-‏͏﻿­⁠᠎ ]{20,}/g, isHtml ? '&#847;&zwnj;&nbsp;'.repeat(30) : '')
        .replace(/[^\x00-\x7f]/g, (ch) => (isHtml ? `&#${ch.codePointAt(0)};` : ch));
    writeFileSync(`out/resend/${name}.mcp.html`, ascii(html, true));
    writeFileSync(`out/resend/${name}.mcp.txt`, ascii(text, false).replace(/\n{3,}/g, '\n\n').trim() + '\n');
    console.log(`✓ Dry run, nothing sent. Wrote out/resend/${name}.html, .txt and ASCII copies .mcp.html/.mcp.txt`);
    if (registered) {
      console.log(`  subject: ${meta.subject}   from: ${meta.from}   variables: ${meta.variables.map((v) => v.key).join(', ')}`);
      console.log(`  Resend id in registry: ${id ?? '(none: a new template)'}`);
    } else {
      console.log(`  placeholders used: ${used.join(', ') || '(none)'}. Declare them in the registry entry, with fallbacks.`);
    }
    return;
  }

  const headers = { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' };
  let templateId = id;
  if (create) {
    if (id) {
      console.error(`✗ "${name}" already has a Resend id (${id}). Use --update, or remove the id to make a second template.`);
      process.exit(1);
    }
    const res = await fetch('https://api.resend.com/templates', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        name: meta.name,
        alias: meta.alias,
        from: meta.from,
        subject: meta.subject,
        reply_to: meta.replyTo,
        variables: meta.variables.map((v) => ({ key: v.key, type: v.type, fallback_value: v.fallbackValue })),
        html,
        text,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      console.error('✗ Create failed:', JSON.stringify(data));
      process.exit(1);
    }
    templateId = data.id;
    console.log(`✓ Created ${name}: ${templateId}. Paste this id into scripts/registry.ts.`);
  } else {
    if (!templateId) {
      console.error(`✗ No id for "${name}" in scripts/registry.ts. Run --create first, then add the id.`);
      process.exit(1);
    }
    const res = await fetch(`https://api.resend.com/templates/${templateId}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify({ html, text }),
    });
    if (!res.ok) {
      console.error('✗ Update failed:', await res.text());
      process.exit(1);
    }
    console.log(`✓ Updated ${name} (${templateId}), as a draft.`);
  }

  if (!publish) {
    console.log(`  Not published. Check it at https://resend.com/templates/${templateId}/editor, then run again with --publish.`);
    return;
  }
  const pub = await fetch(`https://api.resend.com/templates/${templateId}/publish`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  if (!pub.ok) {
    console.error('✗ Publish failed:', await pub.text());
    process.exit(1);
  }
  console.log(`✓ Published. https://resend.com/templates/${templateId}/editor`);
}

main();
