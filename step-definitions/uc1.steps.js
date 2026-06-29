'use strict';
const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

const LoginPage         = require('../pageobjects/login.page');
const InventoryPage     = require('../pageobjects/inventory.page');
const ProductDetailPage = require('../pageobjects/product.detail.page');
const { Logger }        = require('../utils/logger');

const log = new Logger('UC1');

// Module-level state — safe because each WDIO worker is an isolated Node process
let capturedPrice       = null;
let capturedDescription = null;

Given('I am on the SauceDemo login page', async () => {
    await LoginPage.open();
});

Given('I login with {string} and {string}', async (username, password) => {
    log.info(`Attempting login as: ${username}`);
    try {
        await LoginPage.login(username, password);
        await expect(browser).toHaveUrl(expect.stringContaining('inventory'));
        log.info('Login successful — redirected to inventory page');
    } catch (error) {
        log.error(`Login failed: ${error.message}`);
        throw error;
    }
});

Given('I am on the inventory page', async () => {
    try {
        await expect(InventoryPage.pageTitle).toBeDisplayed();
    } catch (error) {
        log.error('Inventory page did not load correctly');
        throw error;
    }
});

When('I capture the price and description of {string} from the inventory', async (productName) => {
    log.info(`Capturing inventory data for: "${productName}"`);
    try {
        capturedPrice       = await InventoryPage.getProductPrice(productName);
        capturedDescription = await InventoryPage.getProductDescription(productName);
        log.info(`  Price:       ${capturedPrice}`);
        log.info(`  Description: ${capturedDescription.substring(0, 70)}...`);
    } catch (error) {
        log.error(`Failed to capture data for "${productName}": ${error.message}`);
        throw error;
    }
});

When('I click on the product title {string}', async (productName) => {
    log.info(`Navigating to detail page: "${productName}"`);
    try {
        await InventoryPage.clickProductTitle(productName);
    } catch (error) {
        log.error(`Could not click product title "${productName}": ${error.message}`);
        throw error;
    }
});

Then('the price on the detail page should match the inventory price', async () => {
    try {
        const detailPrice = await ProductDetailPage.getPrice();
        log.info(`Price check — Inventory: "${capturedPrice}" | Detail page: "${detailPrice}"`);
        assert.strictEqual(
            detailPrice,
            capturedPrice,
            `Price mismatch: inventory shows "${capturedPrice}" but detail page shows "${detailPrice}"`
        );
        log.info('Price assertion PASSED');
    } catch (error) {
        log.error(`Price assertion FAILED: ${error.message}`);
        throw error;
    }
});

Then('the description on the detail page should match the inventory description', async () => {
    try {
        const detailDesc = await ProductDetailPage.getDescription();
        log.info(`Description match: ${detailDesc === capturedDescription}`);
        assert.strictEqual(
            detailDesc,
            capturedDescription,
            'Description on detail page does not match the inventory listing'
        );
        log.info('Description assertion PASSED');
    } catch (error) {
        log.error(`Description assertion FAILED: ${error.message}`);
        throw error;
    }
});

When('I add the item to the cart from the detail page', async () => {
    log.info('Clicking "Add to cart" on the detail page');
    try {
        await ProductDetailPage.addToCart();
        log.info('Item added to cart');
    } catch (error) {
        log.error(`Could not add item to cart: ${error.message}`);
        throw error;
    }
});

Then('the cart badge should show {string}', async (count) => {
    try {
        const badge = await $('.shopping_cart_badge');
        await expect(badge).toBeDisplayed();
        await expect(badge).toHaveText(count);
        log.info(`Cart badge shows "${count}" — PASSED`);
    } catch (error) {
        log.error(`Cart badge assertion FAILED: ${error.message}`);
        throw error;
    }
});
