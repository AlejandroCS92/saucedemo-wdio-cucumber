'use strict';
const path = require('path');

// Pre-downloaded msedgedriver binary (Azure CDN msedgedriver.azureedge.net is decommissioned;
// the binary was downloaded from the new CDN msedgedriver.microsoft.com and placed in ./drivers/).
const MSEDGEDRIVER_PATH = path.resolve(process.cwd(), 'drivers', 'msedgedriver');
// Tell the edgedriver npm package to use the local binary via EDGEDRIVER_PATH.
// Tell WDIO's own setupDriver to skip its auto-download via wdio:edgedriverOptions.binary.
process.env.EDGEDRIVER_PATH = MSEDGEDRIVER_PATH;

const BROWSER = process.env.BROWSER || 'all';

function getCapabilitiesAndServices(browser) {
    switch (browser) {
        case 'firefox':
            return {
                capabilities: [{
                    maxInstances: 1,
                    browserName: 'firefox',
                    acceptInsecureCerts: true,
                    'moz:firefoxOptions': { args: [] }
                }],
                services: [['geckodriver', { outputDir: './logs/geckodriver' }]]
            };

        case 'edge':
            return {
                capabilities: [{
                    maxInstances: 1,
                    browserName: 'MicrosoftEdge',
                    acceptInsecureCerts: true,
                    'ms:edgeOptions': { args: [] },
                    'wdio:edgedriverOptions': { binary: MSEDGEDRIVER_PATH }
                }],
                services: [['edgedriver', { outputDir: './logs/edgedriver' }]]
            };

        default:
            // Firefox + Edge in parallel (EPAM requirement)
            return {
                capabilities: [
                    {
                        maxInstances: 1,
                        browserName: 'firefox',
                        acceptInsecureCerts: true,
                        'moz:firefoxOptions': { args: [] }
                    },
                    {
                        maxInstances: 1,
                        browserName: 'MicrosoftEdge',
                        acceptInsecureCerts: true,
                        'ms:edgeOptions': { args: [] },
                        'wdio:edgedriverOptions': { binary: MSEDGEDRIVER_PATH }
                    }
                ],
                services: [
                    ['geckodriver', { outputDir: './logs/geckodriver' }],
                    ['edgedriver',  { outputDir: './logs/edgedriver'  }]
                ]
            };
    }
}

const { capabilities, services } = getCapabilitiesAndServices(BROWSER);

exports.config = {
    runner: 'local',

    specs: ['./features/**/*.feature'],

    maxInstances: 2,

    capabilities,

    logLevel: 'warn',

    bail: 0,

    baseUrl: 'https://www.saucedemo.com',

    waitforTimeout: 10000,

    connectionRetryTimeout: 120000,

    connectionRetryCount: 3,

    services,

    framework: 'cucumber',

    reporters: ['spec'],

    cucumberOpts: {
        require: ['./step-definitions/**/*.js'],
        backtrace: false,
        requireModule: [],
        dryRun: false,
        failFast: false,
        snippets: true,
        source: true,
        strict: false,
        tagExpression: '',
        timeout: 60000,
        ignoreUndefinedDefinitions: false
    }
};
