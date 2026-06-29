'use strict';

const C = {
    reset:  '\x1b[0m',
    bold:   '\x1b[1m',
    green:  '\x1b[32m',
    yellow: '\x1b[33m',
    red:    '\x1b[31m',
    blue:   '\x1b[34m',
    cyan:   '\x1b[36m'
};

class Logger {
    constructor(context) {
        this.context = context;
    }

    _format(level, message) {
        const ts = new Date().toISOString().replace('T', ' ').slice(0, 23);
        const levelColor = { INFO: C.green, WARN: C.yellow, ERROR: C.red, DEBUG: C.blue }[level] || C.reset;
        return (
            `${C.cyan}[${ts}]${C.reset} ` +
            `${levelColor}${C.bold}[${level}]${C.reset} ` +
            `${C.cyan}[${this.context}]${C.reset} ` +
            message
        );
    }

    info(msg)  { console.log(this._format('INFO', msg)); }
    warn(msg)  { console.warn(this._format('WARN', msg)); }
    error(msg) { console.error(this._format('ERROR', msg)); }
    debug(msg) { console.log(this._format('DEBUG', msg)); }
}

module.exports = { Logger };
