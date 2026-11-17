/**
 * Terminal logger with ANSI color formatting for Node.js backend.
 */

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
  bgBlue: '\x1b[44m',
};

function getTimestamp(): string {
  const now = new Date();
  return now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');
}

export const logger = {
  info: (tag: string, message: string, detail?: any) => {
    const time = `${colors.dim}[${getTimestamp()}]${colors.reset}`;
    const badge = `${colors.cyan}[${tag}]${colors.reset}`;
    console.log(`${time} ${badge} ${message}`);
    if (detail !== undefined) {
      console.log(colors.dim + (typeof detail === 'object' ? JSON.stringify(detail, null, 2) : detail) + colors.reset);
    }
  },

  success: (tag: string, message: string, detail?: any) => {
    const time = `${colors.dim}[${getTimestamp()}]${colors.reset}`;
    const badge = `${colors.green}[${tag}]${colors.reset}`;
    console.log(`${time} ${badge} ${colors.green}✓ ${message}${colors.reset}`);
    if (detail !== undefined) {
      console.log(colors.dim + (typeof detail === 'object' ? JSON.stringify(detail, null, 2) : detail) + colors.reset);
    }
  },

  warn: (tag: string, message: string, detail?: any) => {
    const time = `${colors.dim}[${getTimestamp()}]${colors.reset}`;
    const badge = `${colors.yellow}[${tag}]${colors.reset}`;
    console.warn(`${time} ${badge} ${colors.yellow}⚠ ${message}${colors.reset}`);
    if (detail !== undefined) {
      console.warn(colors.yellow + (typeof detail === 'object' ? JSON.stringify(detail, null, 2) : detail) + colors.reset);
    }
  },

  error: (tag: string, message: string, error?: any) => {
    const time = `${colors.dim}[${getTimestamp()}]${colors.reset}`;
    const badge = `${colors.red}[${tag}]${colors.reset}`;
    console.error(`${time} ${badge} ${colors.red}✗ ${message}${colors.reset}`);
    if (error !== undefined) {
      if (error instanceof Error) {
        console.error(colors.red + error.stack || error.message + colors.reset);
      } else {
        console.error(colors.red + (typeof error === 'object' ? JSON.stringify(error, null, 2) : error) + colors.reset);
      }
    }
  },

  http: (method: string, url: string, status: number, durationMs: number, detail?: string) => {
    const time = `${colors.dim}[${getTimestamp()}]${colors.reset}`;
    const methodColor = method === 'GET' ? colors.blue : colors.magenta;
    const statusColor = status >= 500 ? colors.red : status >= 400 ? colors.yellow : colors.green;
    const durationColor = durationMs < 50 ? colors.green : durationMs < 400 ? colors.yellow : colors.red;

    console.log(
      `${time} ${colors.dim}[HTTP]${colors.reset} ${methodColor}${method}${colors.reset} ${url} ` +
      `${statusColor}${status}${colors.reset} ${durationColor}(${durationMs}ms)${colors.reset}` +
      (detail ? ` ${colors.dim}- ${detail}${colors.reset}` : '')
    );
  },

  banner: (port: number | string, provider: string) => {
    console.log('\n' + colors.cyan + '┌────────────────────────────────────────────────────────────┐' + colors.reset);
    console.log(colors.cyan + '│' + colors.reset + `  ⚡ ${colors.bright}Ayush Waghade — Adaptive Portfolio AI Server${colors.reset}     ` + colors.cyan + '│' + colors.reset);
    console.log(colors.cyan + '├────────────────────────────────────────────────────────────┤' + colors.reset);
    console.log(colors.cyan + '│' + colors.reset + `  • Listening on:  ${colors.green}http://localhost:${port}${colors.reset}                     ` + colors.cyan + '│' + colors.reset);
    console.log(colors.cyan + '│' + colors.reset + `  • AI Engine:     ${colors.yellow}${provider.padEnd(30)}${colors.reset} ` + colors.cyan + '│' + colors.reset);
    console.log(colors.cyan + '│' + colors.reset + `  • Debug Logging: ${colors.green}ENABLED (Verbose & Formatted)${colors.reset}       ` + colors.cyan + '│' + colors.reset);
    console.log(colors.cyan + '└────────────────────────────────────────────────────────────┘' + colors.reset + '\n');
  },
};
