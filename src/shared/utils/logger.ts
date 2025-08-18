// utils/Logger.ts

type LogLevel = 'none' | 'error' | 'warn' | 'info' | 'debug';

const LogLevelOrder: Record<LogLevel, number> = {
  none: 0,
  error: 1,
  warn: 2,
  info: 3,
  debug: 4,
};

const COLORS: Record<LogLevel, string> = {
  error: '\x1b[31m', // red
  warn: '\x1b[33m', // yellow
  info: '\x1b[32m', // green
  debug: '\x1b[34m', // blue
  none: '\x1b[0m', // reset
};

class Logger {
  private static currentLevel: LogLevel = __DEV__ ? 'debug' : 'error';

  static setLevel(level: LogLevel) {
    this.currentLevel = level;
  }

  private static shouldLog(level: LogLevel): boolean {
    return LogLevelOrder[level] <= LogLevelOrder[this.currentLevel];
  }

  private static format(tag: string, level: LogLevel, message: any) {
    const color = COLORS[level];
    const reset = '\x1b[0m';
    const prefix = `${color}[${level.toUpperCase()}][${tag}]${reset}`;
    return `${prefix} ${
      typeof message === 'string' ? message : JSON.stringify(message)
    }`;
  }

  static error(tag: string, message: any, ...extra: any[]) {
    if (this.shouldLog('error')) {
      console.error(this.format(tag, 'error', message), ...extra);
    }
  }

  static warn(tag: string, message: any, ...extra: any[]) {
    if (this.shouldLog('warn')) {
      console.warn(this.format(tag, 'warn', message), ...extra);
    }
  }

  static info(tag: string, message: any, ...extra: any[]) {
    if (this.shouldLog('info')) {
      console.log(this.format(tag, 'info', message), ...extra);
    }
  }

  static debug(tag: string, message: any, ...extra: any[]) {
    if (this.shouldLog('debug')) {
      console.debug(this.format(tag, 'debug', message), ...extra);
    }
  }
}

export default Logger;
