// examples/simple-usage.ts - Simple usage example

import { ParallelLogger, colors, clearScreen, getColumnPosition } from '../lib/index.js';

// Clear the screen
clearScreen();

// Create two loggers
const leftLogger = new ParallelLogger('LEFT', getColumnPosition('left'), colors.BLUE);
const rightLogger = new ParallelLogger('RIGHT', getColumnPosition('right'), colors.GREEN);

// Simple logging
leftLogger.log('Hello from the left!');
rightLogger.log('Hello from the right!');

setTimeout(() => {
  leftLogger.log('Left logger says goodbye');
  rightLogger.log('Right logger says farewell');
  process.exit(0);
}, 2000);
