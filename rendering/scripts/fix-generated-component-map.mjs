import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const GENERATED_MAP_FILES = [
  '.sitecore/component-map.ts',
  '.sitecore/component-map.client.ts',
];

const IMPORT_LINE_PATTERN = /^import \* as (\w+) from '([^']+)';$/gm;

const COMPONENT_ALIASES = [
  {
    alias: 'Dashboard Banner',
    target: 'MHDashboardBanner',
  },
  {
    alias: 'Dashboard Overview',
    target: 'MHDashboardOverview',
  },
  {
    alias: 'Dashboard Booking',
    target: 'MHDashboardBooking',
  },
  {
    alias: 'Dashboard Inbox',
    target: 'MHDashboardInbox',
  },
  {
    alias: 'MH Dashboard Points',
    target: 'MHDashboardPoints',
  },
  {
    alias: 'MH Dashboard Point',
    target: 'MHDashboardPoints',
  },
  {
    alias: 'Dashboard Points',
    target: 'MHDashboardPoints',
  },
  {
    alias: 'Dashboard Point',
    target: 'MHDashboardPoints',
  },
  {
    alias: 'Dashboard Financial',
    target: 'MHDashboardFinancials',
  },
  {
    alias: 'Dashboard Financials',
    target: 'MHDashboardFinancials',
  },
  {
    alias: 'Dashboard Documents',
    target: 'MHDashboardDocuments',
  },
  {
    alias: 'Dashboard Referral',
    target: 'MHDashboardReferral',
  },
  {
    alias: 'Dashboard Referrals',
    target: 'MHDashboardReferral',
  },
  {
    alias: 'Dashboard Settings',
    target: 'MHDashboardSettings',
  },
  {
    alias: 'Dashboard Points Conversion',
    target: 'MHDashboardPointsConversion',
  },
  {
    alias: 'Dashboard Points Conversion History',
    target: 'MHDashboardPointsConversionHistory',
  },
];

function fixImportAliasCollisions(content) {
  const aliasOccurrence = new Map();
  const aliasDuplicateCount = new Map();

  const rewritten = content.replace(
    IMPORT_LINE_PATTERN,
    (line, alias, importPath) => {
      const seenCount = aliasOccurrence.get(alias) ?? 0;
      aliasOccurrence.set(alias, seenCount + 1);

      if (seenCount === 0) {
        return line;
      }

      const nextAlias = `${alias}_${seenCount + 1}`;
      aliasDuplicateCount.set(alias, seenCount + 1);
      return `import * as ${nextAlias} from '${importPath}';`;
    },
  );

  let patched = rewritten;
  for (const [alias, maxCount] of aliasDuplicateCount.entries()) {
    let spreadOccurrence = 0;
    const spreadPattern = new RegExp(`\\{\\s*\\.\\.\\.${alias}\\b`, 'g');

    patched = patched.replace(spreadPattern, (match) => {
      spreadOccurrence += 1;
      if (spreadOccurrence === 1) {
        return match;
      }

      const nextAlias = `${alias}_${Math.min(spreadOccurrence, maxCount)}`;
      return match.replace(`...${alias}`, `...${nextAlias}`);
    });
  }

  return patched;
}

function addComponentAliases(content) {
  let patched = content;

  for (const { alias, target } of COMPONENT_ALIASES) {
    if (patched.includes(`['${alias}',`)) {
      continue;
    }

    const targetEntryPattern = new RegExp(
      `(\\n\\s*\\['${target}', \\{ \\.\\.\\.${target}(?:, componentType: 'client')? \\}\\],)`,
    );
    const targetEntryMatch = patched.match(targetEntryPattern);

    if (!targetEntryMatch) {
      continue;
    }

    const targetEntry = targetEntryMatch[1];
    const aliasEntry = targetEntry.replace(`['${target}',`, `['${alias}',`);
    patched = patched.replace(targetEntry, `${targetEntry}${aliasEntry}`);
  }

  return patched;
}

export async function fixGeneratedComponentMaps({ log = true } = {}) {
  const results = [];

  for (const relativePath of GENERATED_MAP_FILES) {
    const absolutePath = resolve(process.cwd(), relativePath);

    let original;
    try {
      original = await readFile(absolutePath, 'utf8');
    } catch {
      results.push({ file: relativePath, changed: false, skipped: true });
      continue;
    }

    const patched = addComponentAliases(fixImportAliasCollisions(original));
    if (patched === original) {
      results.push({ file: relativePath, changed: false, skipped: false });
      continue;
    }

    await writeFile(absolutePath, patched, 'utf8');
    results.push({ file: relativePath, changed: true, skipped: false });
  }

  if (log) {
    for (const result of results) {
      if (result.skipped) {
        console.warn(`[fix-generated-component-map] skipped (missing): ${result.file}`);
      } else if (result.changed) {
        console.log(`[fix-generated-component-map] fixed: ${result.file}`);
      } else {
        console.log(`[fix-generated-component-map] no changes: ${result.file}`);
      }
    }
  }

  return results;
}

import { pathToFileURL } from 'node:url';

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  fixGeneratedComponentMaps().catch((error) => {
    console.error('[fix-generated-component-map] failed:', error);
    process.exit(1);
  });
}
