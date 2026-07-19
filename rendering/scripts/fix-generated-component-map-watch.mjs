import { watch } from 'node:fs';
import { resolve } from 'node:path';

import { fixGeneratedComponentMaps } from './fix-generated-component-map.mjs';

const WATCH_DIR = resolve(process.cwd(), '.sitecore');
const WATCH_FILES = new Set(['component-map.ts', 'component-map.client.ts']);
const DEBOUNCE_MS = 150;

let debounceTimer;
let running = false;
let pending = false;

async function runFix() {
  if (running) {
    pending = true;
    return;
  }

  running = true;
  try {
    await fixGeneratedComponentMaps({ log: true });
  } catch (error) {
    console.error('[fix-generated-component-map-watch] failed:', error);
  } finally {
    running = false;
    if (pending) {
      pending = false;
      await runFix();
    }
  }
}

function scheduleFix() {
  if (debounceTimer) {
    clearTimeout(debounceTimer);
  }

  debounceTimer = setTimeout(() => {
    void runFix();
  }, DEBOUNCE_MS);
}

await runFix();

watch(WATCH_DIR, (_eventType, filename) => {
  if (!filename) return;
  if (!WATCH_FILES.has(filename.toString())) return;
  scheduleFix();
});

console.log('[fix-generated-component-map-watch] watching .sitecore component maps');
