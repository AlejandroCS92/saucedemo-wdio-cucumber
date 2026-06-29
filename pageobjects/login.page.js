'use strict';
const BasePage = require('./base.page');

class LoginPage extends BasePage {
    // CSS selectors
    get usernameInput()  { return $('#user-name'); }
    get passwordInput()  { return $('#password'); }
    get loginButton()    { return $('#login-button'); }
    get errorContainer() { return $('.error-message-container'); }

    // open() is inherited from BasePage (defaults to '/').

    async login(username, password) {
        await this.usernameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.loginButton.click();
    }
}

module.exports = new LoginPage();
