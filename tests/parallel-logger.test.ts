import { describe, it, expect, beforeEach, afterAll } from 'vitest';
import { ParallelLogger, clearScreen, getColumnPosition, colors } from '../lib/parallel-logger';

// Capture writes
let writes: string[] = [];
const originalWrite = process.stdout.write.bind(process.stdout);

function mockWrite(chunk: any, encoding?: any, cb?: any) {
  writes.push(typeof chunk === 'string' ? chunk : chunk.toString());
  if (typeof cb === 'function') cb();
  return true;
}

describe('ParallelLogger', () => {
  beforeEach(() => {
    writes = [];
    // @ts-ignore
    process.stdout.write = mockWrite;
  });

  afterAll(() => {
    // Restore
    // @ts-ignore
    process.stdout.write = originalWrite;
  });

  it('logs with increasing row positions', () => {
    const logger = new ParallelLogger('TEST', 5, colors.GREEN);
    logger.log('First');
    logger.log('Second');

    // Expect cursor movement sequences for row 1 and 2 at column 5
    const cursorMoves = writes.filter(w => /\x1b\[\d+;\d+H/.test(w));
    expect(cursorMoves.length).toBe(2);
    expect(cursorMoves[0]).toContain('\x1b[1;5H');
    expect(cursorMoves[1]).toContain('\x1b[2;5H');

    // Expect messages contain logger name
    const messages = writes.filter(w => w.includes('[TEST]'));
    expect(messages.length).toBe(2);
    expect(messages[0]).toMatch(/First/);
    expect(messages[1]).toMatch(/Second/);
  });

  it('clearScreen writes ANSI clear sequence', () => {
    clearScreen();
    expect(writes.some(w => w.includes('\x1b[2J'))).toBe(true);
  });

  it('getColumnPosition resolves left/right', () => {
    // Temporarily mock columns
    const original = process.stdout.columns;
    // @ts-ignore
    process.stdout.columns = 100;
    expect(getColumnPosition('left')).toBe(1);
    expect(getColumnPosition('right')).toBe(51);
    // @ts-ignore
    process.stdout.columns = original;
  });
});
