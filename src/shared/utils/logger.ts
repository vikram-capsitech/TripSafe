import Config from 'react-native-config';

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const isDev = Config.APP_ENV === 'development' || __DEV__;

const LOG_LEVELS: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

const CURRENT_LEVEL: LogLevel = isDev ? 'debug' : 'warn';

function shouldLog(level: LogLevel): boolean {
  return LOG_LEVELS[level] >= LOG_LEVELS[CURRENT_LEVEL];
}

function formatTag(tag: string): string {
  return `[TripSafe:${tag}]`;
}

export const Logger = {
  debug: (tag: string, ...args: unknown[]): void => {
    if (shouldLog('debug')) {
      // eslint-disable-next-line no-console
      console.log(formatTag(tag), ...args);
    }
  },

  info: (tag: string, ...args: unknown[]): void => {
    if (shouldLog('info')) {
      // eslint-disable-next-line no-console
      console.log(formatTag(tag), ...args);
    }
  },

  warn: (tag: string, ...args: unknown[]): void => {
    if (shouldLog('warn')) {
      console.warn(formatTag(tag), ...args);
    }
  },

  error: (tag: string, ...args: unknown[]): void => {
    if (shouldLog('error')) {
      console.error(formatTag(tag), ...args);
      // TODO: Send error to Sentry: Sentry.captureException(args[0]);
    }
  },
};
