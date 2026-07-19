import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const isWindows = process.platform === 'win32';
const sitecoreToolsBin = resolve(
  process.cwd(),
  'node_modules/.bin',
  isWindows ? 'sitecore-tools.cmd' : 'sitecore-tools'
);

const spawnArgs = isWindows
  ? ['cmd.exe', ['/c', sitecoreToolsBin, 'project', 'build']]
  : [sitecoreToolsBin, ['project', 'build']];

const result = spawnSync(spawnArgs[0], spawnArgs[1], {
  cwd: process.cwd(),
  env: process.env,
  encoding: 'utf8',
  stdio: 'pipe',
});

if (result.stdout) process.stdout.write(result.stdout);
if (result.stderr) process.stderr.write(result.stderr);

if (result.status === 0) {
  process.exit(0);
}

const combinedOutput = `${result.stdout ?? ''}\n${result.stderr ?? ''}`;
const missingConfigError =
  'Configuration error: provide either Edge contextId (api.edge.contextId) or local credentials (api.local.apiHost + api.local.apiKey).';
const isMissingSitecoreConfig = combinedOutput.includes(missingConfigError);
if (!isMissingSitecoreConfig) {
  process.exit(result.status ?? 1);
}

const requiredGeneratedFiles = [
  '.sitecore/metadata.json',
  '.sitecore/sites.json',
  '.sitecore/import-map.client.ts',
  '.sitecore/import-map.server.ts',
];

const missingFiles = requiredGeneratedFiles.filter(
  (filePath) => !existsSync(resolve(process.cwd(), filePath))
);

if (missingFiles.length > 0) {
  console.error(
    '[sitecore-build-safe] Missing Sitecore credentials and required generated files were not found.'
  );
  console.error(`[sitecore-build-safe] Missing files: ${missingFiles.join(', ')}`);
  process.exit(result.status ?? 1);
}

console.warn(
  '[sitecore-build-safe] Sitecore credentials were not provided. Using existing generated .sitecore artifacts and continuing.'
);
process.exit(0);
