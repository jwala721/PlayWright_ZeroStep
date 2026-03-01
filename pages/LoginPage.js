import { BasePage } from './BasePage.js'

export class LoginPage extends BasePage {
  constructor(page) {
    super(page)
    this.emailInput = 'input[name="Email"]'
    this.passwordInput = 'input[name="Password"]'
    this.loginButton = 'button:has-text("Log in")'
    this.rememberMeCheckbox = 'input#RememberMe'
    this.forgotPasswordLink = 'a:has-text("Forgot password?")'
    this.errorMessage = 'div.message-error'
  }

  async enterEmail(email) {
    await this.fill(this.emailInput, email)
  }

  async enterPassword(password) {
    await this.fill(this.passwordInput, password)
  }

  async clickLoginButton() {
    await this.click(this.loginButton)
    await this.waitForLoadState()
  }

  async checkRememberMe() {
    const checkbox = this.page.locator(this.rememberMeCheckbox)
    if (await checkbox.isVisible()) {
      await checkbox.check()
    }
  }

  async login(email, password) {
    await this.enterEmail(email)
    await this.enterPassword(password)
    await this.clickLoginButton()
  }

  async loginWithRememberMe(email, password) {
    await this.enterEmail(email)
    await this.enterPassword(password)
    await this.checkRememberMe()
    await this.clickLoginButton()
  }

  async getErrorMessage() {
    return await this.getText(this.errorMessage)
  }

  async isErrorMessageVisible() {
    return await this.isVisible(this.errorMessage)
  }
}

export default LoginPage
