#!/usr/bin/env node

import { spawn } from 'child_process';

const linters = [
  { name: 'ESLint (JS/JSX)', cmd: 'npm', args: ['run', 'lint'] },
  { name: 'Stylelint (CSS)', cmd: 'npm', args: ['run', 'lint:css'] },
  { name: 'markdownlint (MD)', cmd: 'npm', args: ['run', 'lint:md'] },
  { name: 'html-validate (HTML)', cmd: 'npm', args: ['run', 'lint:html'] },
  { name: 'Prettier (Format Check)', cmd: 'npm', args: ['run', 'format:check'] },
];

const results = [];

function runLinter(linter) {
  return new Promise(resolve => {
    console.log(`\n${'='.repeat(60)}`);
    console.log(`🔍 Running: ${linter.name}`);
    console.log(`${'='.repeat(60)}\n`);

    const child = spawn(linter.cmd, linter.args, {
      stdio: 'inherit',
    });

    child.on('close', code => {
      results.push({ name: linter.name, passed: code === 0 });
      resolve(code);
    });
  });
}

async function main() {
  console.log('\n🚀 Starting Full Lint Suite...\n');

  for (const linter of linters) {
    await runLinter(linter);
  }

  // Summary
  console.log(`\n${'='.repeat(60)}`);
  console.log('📊 LINT SUMMARY');
  console.log(`${'='.repeat(60)}\n`);

  let allPassed = true;
  for (const result of results) {
    const icon = result.passed ? '✅' : '❌';
    const status = result.passed ? 'PASSED' : 'FAILED';
    console.log(`${icon} ${result.name}: ${status}`);
    if (!result.passed) allPassed = false;
  }

  console.log(`\n${'='.repeat(60)}`);
  if (allPassed) {
    console.log('🎉 All linters passed!');
  } else {
    console.log('⚠️  Some linters failed. Check output above.');
  }
  console.log(`${'='.repeat(60)}\n`);

  process.exit(allPassed ? 0 : 1);
}

main();
