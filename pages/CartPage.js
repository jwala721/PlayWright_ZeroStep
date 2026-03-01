import { BasePage } from './BasePage.js'

export class CartPage extends BasePage {
  constructor(page) {
    super(page)
    this.productNameSelector = 'a.product-name'
    this.quantityInput = 'input.qty-input'
    this.updateCartButton = 'button[name="updatecart"]'
    this.removeCheckbox = 'input[name="removefromcart"]'
    this.emptyCartMessage = 'div.order-summary-content'
    this.checkoutButton = 'button.checkout-buttons button'
    this.continueShoppingButton = 'button.continue-shopping-button'
  }

  async getProductQuantity(productName) {
    const product = this.page.locator(this.productNameSelector).filter({ hasText: productName })
    if (await product.isVisible()) {
      const row = product.locator('..')
      const quantityInput = row.locator(this.quantityInput)
      return await quantityInput.inputValue()
    }
    return null
  }

  async updateQuantity(newQuantity) {
    const quantityInputs = this.page.locator(this.quantityInput)
    const count = await quantityInputs.count()
    for (let i = 0; i < count; i++) {
      await quantityInputs.nth(i).fill(String(newQuantity))
    }
    await this.click(this.updateCartButton)
    await this.waitForLoadState()
  }

  async removeProduct(productName) {
    const product = this.page.locator(this.productNameSelector).filter({ hasText: productName })
    const row = product.locator('..')
    const removeCheckbox = row.locator(this.removeCheckbox)
    await removeCheckbox.check()
    await this.click(this.updateCartButton)
    await this.waitForLoadState()
  }

  async proceedToCheckout() {
    await this.click(this.checkoutButton)
    await this.waitForLoadState()
  }

  async isProductInCart(productName) {
    return await this.isVisible(`text=${productName}`)
  }

  async getCartTotal() {
    return await this.getText('td.total')
  }

  async continueShopping() {
    if (await this.isVisible(this.continueShoppingButton)) {
      await this.click(this.continueShoppingButton)
      await this.waitForLoadState()
    }
  }
}

export default CartPage
