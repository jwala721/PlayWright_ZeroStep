import { test, expect } from '@playwright/test'
import { createRequire } from 'module'
const require = createRequire(import.meta.url)
const { ai } = require('@zerostep/playwright')
import { config } from '../config/config.js'
import { testData } from '../config/testData.js'

test.describe('Checkout - AI Powered E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(config.appUrl)
    await page.waitForLoadState('networkidle')
  })

  test('🧪 AI: Complete E2E checkout flow', async ({ page }) => {
    const aiArgs = { page, test }

    // Step 1: Login
    await ai('Click on the Log in link', aiArgs)
    await ai(`Enter "${config.credentials.email}" in the Email field`, aiArgs)
    await ai(`Enter "${config.credentials.password}" in the Password field`, aiArgs)
    await ai('Click the Log in button', aiArgs)

    // Step 2: Search and add product to cart
    await ai('Search for "Apple MacBook Pro"', aiArgs)
    await ai('Click on the first product in the search results', aiArgs)
    await ai('Set the quantity to 1', aiArgs)
    await ai('Click the Add to cart button', aiArgs)

    // Step 3: Proceed to checkout
    await ai('Click on the Shopping Cart link', aiArgs)
    await ai('Click the Checkout button', aiArgs)

    // Step 4: Verify checkout page
    const checkoutPageVisible = await ai('Confirm the checkout page is displayed with order summary', aiArgs)
    expect(checkoutPageVisible).toBe(true)

    // Step 5: Select payment method
    await ai('Select the Credit Card payment method', aiArgs)

    // Step 6: Complete order
    const orderPlaced = await ai('Confirm the order has been successfully placed', aiArgs)
    expect(orderPlaced).toBe(true)
  })

  test('🧪 AI: Verify shipping address during checkout', async ({ page }) => {
    const aiArgs = { page, test }
    const user = testData.registration.newUser

    // Login
    await ai('Click on the Log in link', aiArgs)
    await ai(`Enter "${config.credentials.email}" in the Email field`, aiArgs)
    await ai(`Enter "${config.credentials.password}" in the Password field`, aiArgs)
    await ai('Click the Log in button', aiArgs)

    // Add product to cart
    await ai('Search for "Samsung Series 9"', aiArgs)
    await ai('Click on the product', aiArgs)
    await ai('Click Add to cart', aiArgs)

    // Go to checkout
    await ai('Click on Shopping Cart', aiArgs)
    await ai('Click the Checkout button', aiArgs)

    // Verify shipping address section
    const shippingAddressVisible = await ai(
      `Confirm the shipping address section shows the customer's address and contact information`,
      aiArgs
    )
    expect(shippingAddressVisible).toBe(true)
  })

  test('🧪 AI: Verify order summary before payment', async ({ page }) => {
    const aiArgs = { page, test }

    // Login
    await ai('Click on the Log in link', aiArgs)
    await ai(`Enter "${config.credentials.email}" in the Email field`, aiArgs)
    await ai(`Enter "${config.credentials.password}" in the Password field`, aiArgs)
    await ai('Click the Log in button', aiArgs)

    // Add multiple products
    await ai('Search for "Nike Blazer"', aiArgs)
    await ai('Click on the product', aiArgs)
    await ai('Set quantity to 2', aiArgs)
    await ai('Click Add to cart', aiArgs)

    // Go to checkout
    await ai('Click on Shopping Cart', aiArgs)
    await ai('Click the Checkout button', aiArgs)

    // Verify order summary
    const orderSummaryVisible = await ai(
      'Confirm the order summary shows all products with quantities and total amount',
      aiArgs
    )
    expect(orderSummaryVisible).toBe(true)
  })

  test('🧪 AI: Complete checkout with different payment method', async ({ page }) => {
    const aiArgs = { page, test }

    // Login
    await ai('Click on the Log in link', aiArgs)
    await ai(`Enter "${config.credentials.email}" in the Email field`, aiArgs)
    await ai(`Enter "${config.credentials.password}" in the Password field`, aiArgs)
    await ai('Click the Log in button', aiArgs)

    // Add product
    await ai('Search for "Apple MacBook Pro"', aiArgs)
    await ai('Click on the product', aiArgs)
    await ai('Click Add to cart', aiArgs)

    // Checkout
    await ai('Click on Shopping Cart', aiArgs)
    await ai('Click the Checkout button', aiArgs)

    // Select payment
    await ai('Select the "Credit Card" payment method', aiArgs)
    await ai('Click the Purchase Order button to finalize the order', aiArgs)

    // Verify success
    const orderComplete = await ai(
      'Confirm the "Thank you" message appears indicating successful order placement',
      aiArgs
    )
    expect(orderComplete).toBe(true)
  })
})
