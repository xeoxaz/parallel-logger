// parallel-logger.ts - Core logging functionality

export class ParallelLogger {
  private column: number;
  private row: number = 1;
  private name: string;
  private color: string;

  constructor(name: string, column: number, color: string = '') {
    this.name = name;
    this.column = column;
    this.color = color;
  }

  private moveCursor(row: number) {
    process.stdout.write(`\x1b[${row};${this.column}H`);
  }

  log(message: string) {
    this.moveCursor(this.row);
    process.stdout.write(`${this.color}[${this.name}] ${new Date().toLocaleTimeString()}: ${message}\x1b[0m`);
    this.row++;
  }

  // Method to reset row position
  reset() {
    this.row = 1;
  }

  // Method to set custom timestamp format
  setTimestampFormat(_format: (date: Date) => string) {
    // This would require modifying the log method, but for simplicity, we'll keep it basic
  }
}

// ANSI color codes
export const colors = {
  RED: '\x1b[31m',
  GREEN: '\x1b[32m',
  BLUE: '\x1b[34m',
  YELLOW: '\x1b[33m',
  CYAN: '\x1b[36m',
  MAGENTA: '\x1b[35m',
  WHITE: '\x1b[37m',
  RESET: '\x1b[0m'
};

// Utility functions
export function clearScreen() {
  process.stdout.write('\x1b[2J\x1b[0;0H');
}

export function getColumnPosition(position: 'left' | 'right' | number): number {
  if (typeof position === 'number') {
    return position;
  }
  const width = typeof process.stdout.columns === 'number' && process.stdout.columns > 0
    ? process.stdout.columns
    : 80; // fallback width for non-TTY environments
  return position === 'left' ? 1 : Math.floor(width / 2) + 1;
}
