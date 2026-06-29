'use strict';
const BasePage = require('./base.page');

class InventoryPage extends BasePage {
    // CSS selector for page title
    get pageTitle() { return $('.title'); }

    // XPath: find the exact inventory card that contains the named product
    getProductCard(productName) {
        return $(
            `//div[@class="inventory_item"]` +
            `[.//div[contains(@class,"inventory_item_name")` +
            ` and normalize-space(text())="${productName}"]]`
        );
    }

    async getProductPrice(productName) {
        const card = await this.getProductCard(productName);
        // CSS selector chained after XPath-located parent element
        const priceEl = await card.$('.inventory_item_price');
        return (await priceEl.getText()).trim();
    }

    async getProductDescription(productName) {
        const card = await this.getProductCard(productName);
        // CSS selector chained after XPath-located parent element
        const descEl = await card.$('.inventory_item_desc');
        return (await descEl.getText()).trim();
    }

    async clickProductTitle(productName) {
        // XPath: locate product title link and click it
        const titleLink = await $(
            `//div[contains(@class,"inventory_item_name")` +
            ` and normalize-space(text())="${productName}"]`
        );
        await titleLink.click();
    }
}

module.exports = new InventoryPage();
