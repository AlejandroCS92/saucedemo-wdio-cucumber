'use strict';
const BasePage = require('./base.page');

class FooterPage extends BasePage {
    // CSS selector for footer container
    get footer() { return $('footer.footer'); }

    // CSS selectors using data-test attributes — the stable, intended hook
    // SauceDemo exposes for these elements (preferred over brittle text/href XPath).
    get twitterLink()  { return $('[data-test="social-twitter"]'); }
    get facebookLink() { return $('[data-test="social-facebook"]'); }
    get linkedinLink() { return $('[data-test="social-linkedin"]'); }

    async scrollToFooter() {
        // Reuse the inherited helper: scroll into viewport, then let links settle.
        await this.scrollIntoView(this.footer, 500);
    }
}

module.exports = new FooterPage();
