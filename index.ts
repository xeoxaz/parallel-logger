// Demo of the Parallel Logger package

import { ParallelLogger, colors, clearScreen, getColumnPosition } from './lib/index.js';

// Clear screen
clearScreen();

// Create two separate loggers
const logger1 = new ParallelLogger('SYSTEM', getColumnPosition('left'), colors.RED);
const logger2 = new ParallelLogger('APP', getColumnPosition('right'), colors.GREEN);

// Simulate different types of logs
const systemLogs = [
  'Initializing core modules...',
  'Loading configuration...',
  'Connecting to database...',
  'Starting services...',
  'System ready!'
];

const appLogs = [
  'User login attempt',
  'Processing request...',
  'Fetching data from API',
  'Rendering UI components',
  'Cache updated'
];

let sysIndex = 0;
let appIndex = 0;

// Log system events
const sysInterval = setInterval(() => {
  if (sysIndex < systemLogs.length) {
    logger1.log(systemLogs[sysIndex]!);
    sysIndex++;
  } else {
    logger1.log(`Heartbeat ${Math.floor(Math.random() * 100)}`);
  }
}, 400);

// Log app events
const appInterval = setInterval(() => {
  if (appIndex < appLogs.length) {
    logger2.log(appLogs[appIndex]!);
    appIndex++;
  } else {
    logger2.log(`Event ${Math.floor(Math.random() * 1000)}`);
  }
}, 600);

// Stop after 15 seconds
setTimeout(() => {
  clearInterval(sysInterval);
  clearInterval(appInterval);
  process.stdout.write('\x1b[0m'); // Reset color
  console.log('\n\nDemo completed! Check out the README for usage instructions.');
  process.exit(0);
}, 15000);