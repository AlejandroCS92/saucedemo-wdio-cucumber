'use strict';
const { After } = require('@cucumber/cucumber');

// Clear the SauceDemo cart (stored in localStorage) after each scenario
// so the next scenario always starts with an empty cart.
// Wrapped in try/catch: the browser may be on about:blank if a scenario failed early.
After(async function () {
    try {
        await browser.execute(() => {
            window.localStorage.clear();
            window.sessionStorage.clear();
        });
    } catch (_) {
        // Not on saucedemo.com — nothing to clear
    }
});
