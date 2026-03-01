export class BasePage {
  constructor(page) {
    this.page = page
  }

  async goto(url) {
    await this.page.goto(url)
    await this.page.waitForLoadState('networkidle')
  }

  async click(selector) {
    await this.page.click(selector)
  }

  async fill(selector, text) {
    await this.page.fill(selector, text)
  }

  async waitForElement(selector, timeout = 30000) {
    await this.page.waitForSelector(selector, { timeout })
  }

  async isVisible(selector) {
    return await this.page.isVisible(selector)
  }

  async getText(selector) {
    return await this.page.textContent(selector)
  }

  async getLocator(selector) {
    return this.page.locator(selector)
  }

  async setViewportSize(width = 1920, height = 1080) {
    await this.page.setViewportSize({ width, height })
  }

  async waitForLoadState() {
    await this.page.waitForLoadState('networkidle')
  }

  async scrollIntoView(selector) {
    await this.page.locator(selector).scrollIntoViewIfNeeded()
  }

  async waitForTimeout(ms) {
    await this.page.waitForTimeout(ms)
  }

  async takeScreenshot(name) {
    await this.page.screenshot({ path: `./test-results/${name}.png` })
  }
}

export default BasePage
