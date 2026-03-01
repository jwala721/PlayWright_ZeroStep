import { BasePage } from './BasePage.js'

export class HomePage extends BasePage {
  constructor(page) {
    super(page)
    this.registerLink = 'a.ico-register'
    this.loginLink = 'a.ico-login'
    this.logoutLink = 'a.ico-logout'
    this.accountLink = 'a.ico-account'
    this.searchBox = 'input#small-searchterms'
    this.cartLabel = 'span.cart-label'
    this.topMenu = 'div.top-menu'
  }

  async navigateToHome() {
    await this.goto('/')
  }

  async clickRegisterLink() {
    await this.click(this.registerLink)
    await this.waitForLoadState()
  }

  async clickLoginLink() {
    await this.click(this.loginLink)
    await this.waitForLoadState()
  }

  async clickLogoutLink() {
    if (await this.isVisible(this.logoutLink)) {
      await this.click(this.logoutLink)
      await this.waitForLoadState()
    }
  }

  async searchProduct(productName) {
    const searchField = this.page.locator(this.searchBox)
    await searchField.waitFor({ state: 'visible', timeout: 10000 })
    await searchField.fill(productName)
    await this.page.keyboard.press('Enter')
    await this.waitForLoadState()
  }

  async goToCart() {
    await this.click(this.cartLabel)
    await this.waitForLoadState()
  }

  async isUserLoggedIn() {
    return await this.isVisible(this.accountLink)
  }

  async isUserLoggedOut() {
    return !(await this.isVisible(this.accountLink))
  }
}

export default HomePage
