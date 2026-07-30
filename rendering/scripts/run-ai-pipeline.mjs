import { execSync } from 'child_process';

// Capture any arguments passed to the script
const commitMessage = process.argv.slice(2).join(' ').trim();

if (!commitMessage) {
  console.error('❌ Error: A commit message is required to run the pipeline!');
  console.log('\nUsage:');
  console.log('  npm run ai:pipeline "feat: complete ticket implementation"');
  console.log('  npm run ai:pipeline -- "feat: complete ticket implementation"');
  process.exit(1);
}

try {
  const execOpts = { stdio: 'inherit' };
  const gitOpts = { stdio: 'inherit', cwd: '..' };
  
  console.log('🚀 Starting AI Documentation & PR Pipeline...\n');

  // 1. Run related unit tests dynamically for any modified files
  const statusOutput = execSync('git status --porcelain', { cwd: '..' }).toString();
  const modifiedFiles = statusOutput
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 2)
    .map(line => line.slice(3).trim())
    .filter(file => file.startsWith('rendering/'))
    .map(file => file.replace('rendering/', ''))
    .filter(file => file.endsWith('.ts') || file.endsWith('.tsx'));

  if (modifiedFiles.length > 0) {
    console.log(`🧪 Running related tests for modified source files:\n${modifiedFiles.map(f => `  - ${f}`).join('\n')}\n`);
    execSync(`npx jest --findRelatedTests ${modifiedFiles.join(' ')}`, execOpts);
  } else {
    console.log('🧪 No modified TypeScript/TSX source files found. Skipping test validation.');
  }

  // 2. Stage all changes
  console.log('\n📦 Staging changes...');
  execSync('git add .', gitOpts);

  // 3. Run Ticket Doc Generator
  console.log('\n📝 Generating Ticket Documentation...');
  execSync('npm run ai:ticket-doc', execOpts);

  // 4. Stage newly generated ticket doc (which lives in parent docs/tickets/ folder)
  console.log('\n📦 Staging generated ticket doc...');
  execSync('git add .', gitOpts);

  // 5. Run PR Summary Generator
  console.log('\n📋 Compiling PR Summary...');
  execSync('npm run ai:pr-summary', execOpts);

  // 6. Commit changes with the custom message
  console.log(`\n💾 Committing changes: "${commitMessage}"...`);
  // Escape any existing double quotes in the commit message safely
  const escapedMessage = commitMessage.replace(/"/g, '\\"');
  execSync(`git commit -m "${escapedMessage}"`, gitOpts);

  // 7. Push to remote branch
  const currentBranch = execSync('git branch --show-current', { cwd: '..' }).toString().trim();
  console.log(`\n📤 Pushing commits to origin/${currentBranch}...`);
  execSync(`git push origin ${currentBranch}`, gitOpts);

  // 8. Publish to Bitbucket
  console.log('\n🚀 Publishing PR to Bitbucket...');
  execSync('npm run ai:pr-publish', execOpts);

  console.log('\n🎉 Complete! Your Pull Request has been compiled and created on Bitbucket.');
} catch (error) {
  console.error('\n❌ Pipeline failed during execution. See details above.');
  process.exitCode = 1;
}
