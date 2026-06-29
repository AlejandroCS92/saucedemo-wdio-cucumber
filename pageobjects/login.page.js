'use strict';
const BasePage = require('./base.page');

class LoginPage {
    // CSS selectors
    get usernameInput()  { return $('#user-name'); }
    get passwordInput()  { return $('#password'); }
    get loginButton()    { return $('#login-button'); }
    get errorContainer() { return $('.error-message-container'); }

    async open() {
        return BasePage.open('/');
    }

    async login(username, password) {
        await this.usernameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.loginButton.click();
    }
}

module.exports = new LoginPage();
