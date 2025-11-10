const { execSync } = require('child_process');
const fs = require('fs');

function runCommand(cmd) {
  console.log(`Running: ${cmd}`);
  execSync(cmd, { stdio: 'inherit' });
}

function fileExists(path) {
  return fs.existsSync(path);
}

try {
  if (fileExists('next.config.js')) {
    console.log('Detected Next.js project');
    runCommand('next build');
    // Next.js output is .next (Vercel-ready)
  } else if (fileExists('vite.config.js')) {
    console.log('Detected Vite project');
    runCommand('vite build');
    // Vite outputs to dist
  } else if (fileExists('package.json')) {
    // Check dependencies for React or Express or others
    const pkg = JSON.parse(fs.readFileSync('package.json', 'utf-8'));
    const deps = {...pkg.dependencies, ...pkg.devDependencies};

    if (deps.react) {
      console.log('Detected React project');
      runCommand('react-scripts build');
    } else if (deps.express) {
      console.log('Detected Express project - no build needed, use public folder');
      // No build step, just static files in public
    } else {
      console.log('No recognized framework detected, assuming static files in public');
    }
  } else {
    console.log('No package.json found, assuming static files in public');
  }
} catch (error) {
  console.error('Build failed:', error);
  process.exit(1);
}