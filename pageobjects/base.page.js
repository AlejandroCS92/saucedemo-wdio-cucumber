'use strict';

class BasePage {
    async open(path = '/') {
        return browser.url(`https://www.saucedemo.com${path}`);
    }
}

module.exports = new BasePage();
