'use strict';

/**
 * BasePage — common foundation for every Page Object.
 *
 * Design pattern: Template Method + inheritance on top of the Page Object Model.
 * Shared navigation and interaction helpers live here once; every concrete page
 * (Login, Inventory, ProductDetail, Footer) EXTENDS this class and adds only its
 * own selectors and page-specific actions. If a cross-cutting helper changes
 * (base URL, scroll behaviour, common waits) we edit it in a single place.
 */
class BasePage {
    /** Single source of truth for the application base URL. */
    get baseUrl() {
        return 'https://www.saucedemo.com';
    }

    /** Navigate to a path relative to the SauceDemo base URL. */
    async open(path = '/') {
        return browser.url(`${this.baseUrl}${path}`);
    }

    /** Scroll an element into view and let the UI settle before interacting. */
    async scrollIntoView(element, pause = 300) {
        await element.scrollIntoView({ block: 'start' });
        await browser.pause(pause);
    }
}

// Export the CLASS so concrete pages can `extends BasePage`.
module.exports = BasePage;
