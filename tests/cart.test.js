import { test, expect } from '@playwright/test'
import { createRequire } from 'module'
const require = createRequire(import.meta.url)
const { ai } = require('@zerostep/playwright')
import { config } from '../config/config.js'
import { testData } from '../config/testData.js'
import { HomePage } from '../pages/HomePage.js'
import { CartPage } from '../pages/CartPage.js'

test.describe('Shopping Cart - Traditional POM + AI Tests', () => {
  let homePage
  let cartPage

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page)
    cartPage = new CartPage(page)
    await homePage.navigateToHome()
  })

  test('🧪 AI: Add product to cart and verify quantity', async ({ page }) => {
    const aiArgs = { page, test }
    const product = testData.products.laptop

    // Login
    await ai('Click on the Log in link', aiArgs)
    await ai(`Enter "${config.credentials.email}" in the Email field`, aiArgs)
    await ai(`Enter "${config.credentials.password}" in the Password field`, aiArgs)
    await ai('Click the Log in button', aiArgs)

    // Search for product
    await ai(`Search for "${product.name}"`, aiArgs)

    // Navigate to product
    await ai(`Click on the "${product.name}" product link`, aiArgs)

    // Add to cart
    await ai('Click the Add to cart button', aiArgs)

    // Verify success
    const addedSuccessfully = await ai('Confirm the product was added to cart with success message', aiArgs)
    expect(addedSuccessfully).toBe(true)
  })

  test('✅ Traditional: Update cart quantity', async ({ page }) => {
    await homePage.clickLoginLink()

    const loginPage = new (await import('../pages/LoginPage.js')).LoginPage(page)
    await loginPage.login(config.credentials.email, config.credentials.password)

    // Navigate to cart page
    await homePage.goToCart()

    // Update quantity
    await cartPage.updateQuantity(2)

    // Verify quantity updated
    const quantity = await cartPage.getQuantity()
    expect(quantity).toBe('2')
  })

  test('🧪 AI: Remove product from cart', async ({ page }) => {
    const aiArgs = { page, test }

    // Login
    await ai('Click on the Log in link', aiArgs)
    await ai(`Enter "${config.credentials.email}" in the Email field`, aiArgs)
    await ai(`Enter "${config.credentials.password}" in the Password field`, aiArgs)
    await ai('Click the Log in button', aiArgs)

    // Add product to cart first
    await ai(`Search for "Apple MacBook Pro"`, aiArgs)
    await ai('Click on the first product result', aiArgs)
    await ai('Click the Add to cart button', aiArgs)

    // Go to cart and remove
    await ai('Click on the Shopping Cart link', aiArgs)
    await ai('Check the checkbox to select the product for removal', aiArgs)
    await ai('Click the Update Shopping Cart button', aiArgs)

    // Verify removal
    const productRemoved = await ai('Confirm the product has been removed from the cart', aiArgs)
    expect(productRemoved).toBe(true)
  })

  test('🧪 AI: View cart totals and checkout', async ({ page }) => {
    const aiArgs = { page, test }

    // Login
    await ai('Click on the Log in link', aiArgs)
    await ai(`Enter "${config.credentials.email}" in the Email field`, aiArgs)
    await ai(`Enter "${config.credentials.password}" in the Password field`, aiArgs)
    await ai('Click the Log in button', aiArgs)

    // Add product
    await ai(`Search for "Apple MacBook Pro"`, aiArgs)
    await ai('Click on the first product', aiArgs)
    await ai('Click Add to cart button', aiArgs)

    // View cart
    await ai('Click on the Shopping Cart link', aiArgs)

    // Verify totals are visible
    const totalsVisible = await ai(
      'Confirm the order totals section with Subtotal, Tax, and Total amounts is visible',
      aiArgs
    )
    expect(totalsVisible).toBe(true)
  })
})
