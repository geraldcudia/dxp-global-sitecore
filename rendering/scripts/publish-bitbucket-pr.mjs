import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

// Parse .env files if present (zero-dependency)
function loadEnvFile(filePath) {
  if (fs.existsSync(filePath)) {
    const lines = fs.readFileSync(filePath, 'utf-8').split('\n');
    for (const line of lines) {
      const trimmedLine = line.trim();
      if (!trimmedLine || trimmedLine.startsWith('#')) continue;
      
      const match = trimmedLine.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (match) {
        const key = match[1];
        let value = match[2] || '';
        // Remove surrounding quotes
        if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
        else if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1);
        
        if (!process.env[key]) {
          process.env[key] = value.trim();
        }
      }
    }
  }
}

// Load env files from various potential locations
const envFilesToTry = [
  path.resolve('.env'),
  path.resolve('.env.local'),
  path.resolve('rendering/.env.local'),
  path.resolve('rendering/.env'),
  path.resolve('../.env'),
  path.resolve('../.env.local'),
  path.resolve('../rendering/.env.local')
];

for (const envFile of envFilesToTry) {
  loadEnvFile(envFile);
}

// Ensure required environment variables are present
const { BITBUCKET_USERNAME, BITBUCKET_APP_PASSWORD, BITBUCKET_WORKSPACE, BITBUCKET_REPO_SLUG } = process.env;

if (!BITBUCKET_USERNAME || !BITBUCKET_APP_PASSWORD || !BITBUCKET_WORKSPACE || !BITBUCKET_REPO_SLUG) {
  console.error('❌ Error: Missing required Bitbucket environment variables!');
  console.log('Please ensure that the following environment variables are set in your terminal or inside your local .env.local / .env file:');
  console.log('  BITBUCKET_USERNAME');
  console.log('  BITBUCKET_APP_PASSWORD');
  console.log('  BITBUCKET_WORKSPACE');
  console.log('  BITBUCKET_REPO_SLUG');
  process.exit(1);
}

try {
  // 1. Retrieve the current active branch name
  const currentBranch = execSync('git branch --show-current').toString().trim();
  if (!currentBranch || currentBranch === 'develop' || currentBranch === 'main') {
    console.error(`❌ Error: Cannot create a pull request from branch: "${currentBranch || 'unknown'}"`);
    process.exit(1);
  }

  // 2. Find and read the generated PR summary
  // Look for PR_SUMMARY.md in both current folder and parent folder
  const pathsToTry = [
    path.resolve('PR_SUMMARY.md'),
    path.resolve('../PR_SUMMARY.md'),
    path.resolve('rendering/PR_SUMMARY.md')
  ];

  let summaryPath = null;
  for (const p of pathsToTry) {
    if (fs.existsSync(p)) {
      summaryPath = p;
      break;
    }
  }

  if (!summaryPath) {
    console.error('❌ Error: PR_SUMMARY.md not found! Please run npm run ai:pr-summary first.');
    process.exit(1);
  }

  console.log(`📖 Reading PR summary from: ${summaryPath}`);
  const summaryContent = fs.readFileSync(summaryPath, 'utf-8');

  // 3. Retrieve the Pull Request Title from the latest Git commit message
  let title = `Pull Request: ${currentBranch}`;
  try {
    const lastCommitSubject = execSync('git log -1 --pretty=%s').toString().trim();
    if (lastCommitSubject) {
      title = lastCommitSubject;
    }
  } catch (e) {
    console.warn('⚠️ Warning: Failed to retrieve last commit message, falling back to default.');
  }

  // Remove all HTML comments from the description body before passing to Bitbucket API payload
  const description = summaryContent.replace(/<!--[\s\S]*?-->/g, '').trim();

  console.log(`\n🚀 Creating Pull Request for branch: "${currentBranch}"...`);
  console.log(`📌 Title: "${title}"`);

  // 4. Construct payload for Bitbucket API v2.0
  const payload = {
    title: title,
    description: description,
    source: {
      branch: { name: currentBranch }
    },
    destination: {
      branch: { name: 'develop' } // Target branch is develop in this repo
    }
  };

  const auth = Buffer.from(`${BITBUCKET_USERNAME}:${BITBUCKET_APP_PASSWORD}`).toString('base64');
  const apiUrl = `https://api.bitbucket.org/2.0/repositories/${BITBUCKET_WORKSPACE}/${BITBUCKET_REPO_SLUG}/pullrequests`;

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Basic ${auth}`
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json();

  if (response.ok) {
    console.log(`\n✅ Success! Pull Request created successfully!`);
    console.log(`🔗 PR Link: ${data.links.html.href}`);
    
    // Clean up temporary PR summary file
    fs.unlinkSync(summaryPath);
    console.log(`🧹 Deleted temporary file: ${summaryPath}`);
  } else {
    console.error('\n❌ Bitbucket API Error:', data.error?.message || data);
    process.exitCode = 1; // Let the process exit naturally with code 1 instead of process.exit()
  }
} catch (error) {
  console.error('\n❌ Failed to publish PR:', error.message);
  process.exitCode = 1; // Let the process exit naturally with code 1 instead of process.exit()
}
