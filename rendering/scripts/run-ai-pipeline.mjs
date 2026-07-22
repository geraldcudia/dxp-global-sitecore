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
  
  console.log('🚀 Starting AI Documentation & PR Pipeline...\n');

  // 1. Stage all changes
  console.log('📦 Staging changes...');
  execSync('git add .', execOpts);

  // 2. Run Ticket Doc Generator
  console.log('\n📝 Generating Ticket Documentation...');
  execSync('npm run ai:ticket-doc', execOpts);

  // 3. Stage newly generated ticket doc
  console.log('\n📦 Staging generated ticket doc...');
  execSync('git add .', execOpts);

  // 4. Run PR Summary Generator
  console.log('\n📋 Compiling PR Summary...');
  execSync('npm run ai:pr-summary', execOpts);

  // 5. Commit changes with the custom message
  console.log(`\n💾 Committing changes: "${commitMessage}"...`);
  // Escape any existing double quotes in the commit message safely
  const escapedMessage = commitMessage.replace(/"/g, '\\"');
  execSync(`git commit -m "${escapedMessage}"`, execOpts);

  // 6. Push to remote branch
  const currentBranch = execSync('git branch --show-current').toString().trim();
  console.log(`\n📤 Pushing commits to origin/${currentBranch}...`);
  execSync(`git push origin ${currentBranch}`, execOpts);

  // 7. Publish to Bitbucket
  console.log('\n🚀 Publishing PR to Bitbucket...');
  execSync('npm run ai:pr-publish', execOpts);

  console.log('\n🎉 Complete! Your Pull Request has been compiled and created on Bitbucket.');
} catch (error) {
  console.error('\n❌ Pipeline failed during execution. See details above.');
  process.exitCode = 1;
}
