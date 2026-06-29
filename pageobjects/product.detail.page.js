'use strict';
const BasePage = require('./base.page');

class ProductDetailPage extends BasePage {
    // CSS selectors for detail page content
    get productName()  { return $('.inventory_details_name'); }
    get productDesc()  { return $('.inventory_details_desc'); }
    get productPrice() { return $('.inventory_details_price'); }

    // XPath selector for the Add to Cart button (demonstrates XPath)
    get addToCartBtn() {
        return $('//button[@data-test="add-to-cart"]');
    }

    // CSS selector for the cart icon badge
    get cartBadge()    { return $('.shopping_cart_badge'); }

    async getPrice() {
        return (await this.productPrice.getText()).trim();
    }

    async getDescription() {
        return (await this.productDesc.getText()).trim();
    }

    async addToCart() {
        await this.addToCartBtn.click();
    }
}

module.exports = new ProductDetailPage();
