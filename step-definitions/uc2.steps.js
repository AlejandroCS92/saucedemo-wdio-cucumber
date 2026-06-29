'use strict';
const { When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

const FooterPage = require('../pageobjects/footer.page');
const { Logger } = require('../utils/logger');

const log = new Logger('UC2');

When('I scroll to the footer', async () => {
    log.info('Scrolling to footer section');
    try {
        await FooterPage.scrollToFooter();
        log.info('Footer is now in viewport');
    } catch (error) {
        log.error(`Could not scroll to footer: ${error.message}`);
        throw error;
    }
});

Then('the Twitter link should be visible', async () => {
    try {
        await expect(FooterPage.twitterLink).toBeDisplayed();
        log.info('Twitter link is visible — PASSED');
    } catch (error) {
        log.error(`Twitter link not visible: ${error.message}`);
        throw error;
    }
});

Then('the Facebook link should be visible', async () => {
    try {
        await expect(FooterPage.facebookLink).toBeDisplayed();
        log.info('Facebook link is visible — PASSED');
    } catch (error) {
        log.error(`Facebook link not visible: ${error.message}`);
        throw error;
    }
});

Then('the LinkedIn link should be visible', async () => {
    try {
        await expect(FooterPage.linkedinLink).toBeDisplayed();
        log.info('LinkedIn link is visible — PASSED');
    } catch (error) {
        log.error(`LinkedIn link not visible: ${error.message}`);
        throw error;
    }
});

Then('the Twitter link href should contain {string}', async (expected) => {
    try {
        const href = await FooterPage.twitterLink.getAttribute('href');
        log.info(`Twitter href: ${href}`);
        assert.ok(href && href.includes(expected),
            `Twitter href "${href}" does not contain "${expected}"`);
        log.info('Twitter URL assertion PASSED');
    } catch (error) {
        log.error(`Twitter URL assertion FAILED: ${error.message}`);
        throw error;
    }
});

Then('the Facebook link href should contain {string}', async (expected) => {
    try {
        const href = await FooterPage.facebookLink.getAttribute('href');
        log.info(`Facebook href: ${href}`);
        assert.ok(href && href.includes(expected),
            `Facebook href "${href}" does not contain "${expected}"`);
        log.info('Facebook URL assertion PASSED');
    } catch (error) {
        log.error(`Facebook URL assertion FAILED: ${error.message}`);
        throw error;
    }
});

Then('the LinkedIn link href should contain {string}', async (expected) => {
    try {
        const href = await FooterPage.linkedinLink.getAttribute('href');
        log.info(`LinkedIn href: ${href}`);
        assert.ok(href && href.includes(expected),
            `LinkedIn href "${href}" does not contain "${expected}"`);
        log.info('LinkedIn URL assertion PASSED');
    } catch (error) {
        log.error(`LinkedIn URL assertion FAILED: ${error.message}`);
        throw error;
    }
});
