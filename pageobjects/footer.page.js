'use strict';

class FooterPage {
    // CSS selector for footer container
    get footer() { return $('footer.footer'); }

    // CSS selectors using data-test attributes (discovered from the actual DOM)
    get twitterLink()  { return $('[data-test="social-twitter"]'); }
    get facebookLink() { return $('[data-test="social-facebook"]'); }
    get linkedinLink() { return $('[data-test="social-linkedin"]'); }

    // XPath alternative — locate social links by href content (demonstrates XPath knowledge)
    getSocialLinkByHref(domain) {
        return $(`//ul[contains(@class,"social")]//a[contains(@href,"${domain}")]`);
    }

    async scrollToFooter() {
        // Scroll footer into viewport, then wait for social links to stabilise
        await this.footer.scrollIntoView({ block: 'start' });
        await browser.pause(500);
    }
}

module.exports = new FooterPage();
