import { test, expect } from '@playwright/test'
import { createRequire } from 'module'
const require = createRequire(import.meta.url)
const { ai } = require('@zerostep/playwright')
import { config } from '../config/config.js'
import { testData } from '../config/testData.js'

test.describe('Registration - AI Powered Tests', () => {
  let page

  test.beforeEach(async ({ page: testPage }) => {
    page = testPage
    await page.goto(config.appUrl)
    await page.waitForLoadState('networkidle')
  })

  test('🧪 AI: Complete registration flow with form validation', async () => {
    const aiArgs = { page, test }
    const user = testData.registration.newUser
    const email = 'aiuser' + Date.now() + '@mailinator.com'

    // Step 1: Click Register Link
    await ai('Click on the Register link in the navigation menu', aiArgs)

    // Step 2: Fill Registration Form using AI
    await ai(`In the Name field, enter "${user.firstName}"`, aiArgs)
    await ai(`In the Email field, enter "${email}"`, aiArgs)
    await ai(`In the Password field, enter "${user.password}"`, aiArgs)
    await ai(`In the Confirm Password field, enter "${user.password}"`, aiArgs)

    // Step 3: Select Gender
    await ai('Select the Male gender option', aiArgs)

    // Step 4: Select Date of Birth
    await ai(`Select day "${user.dateOfBirth.day}" from the Date of Birth day dropdown`, aiArgs)
    await ai(`Select month "${user.dateOfBirth.month}" from the Date of Birth month dropdown`, aiArgs)
    await ai(`Select year "${user.dateOfBirth.year}" from the Date of Birth year dropdown`, aiArgs)

    // Step 5: Scroll down to see more form fields
    await page.mouse.wheel(0, 600)

    // Step 6: Check Checkboxes
    await ai('Check the Newsletter checkbox', aiArgs)
    await ai('Check the Receive special offers checkbox', aiArgs)

    // Step 7: Fill Address Information
    await ai(`In the First name field, enter "${user.firstName}"`, aiArgs)
    await ai(`In the Last name field, enter "${user.lastName}"`, aiArgs)
    await ai(`In the Company field, enter "${user.company}"`, aiArgs)
    await ai(`In the Address field, enter "${user.address}"`, aiArgs)

    // Step 8: Scroll down again
    await page.mouse.wheel(0, 600)

    // Step 9: Fill Country and City Information
    await ai(`Select "${user.country}" from the Country dropdown`, aiArgs)
    await ai(`In the State field, enter "${user.state}"`, aiArgs)
    await ai(`In the City field, enter "${user.city}"`, aiArgs)
    await ai(`In the Zipcode field, enter "${user.zipCode}"`, aiArgs)
    await ai(`In the Mobile Number field, enter "${user.phone}"`, aiArgs)

    // Step 10: Click Register Button
    await ai('Click the Register button', aiArgs)

    // Step 11: Verify Success
    const isAccountCreated = await ai(
      'Confirm that the "Your registration completed" message is visible',
      aiArgs
    )

    expect(isAccountCreated).toBe(true)
  })

  test('🧪 AI: Login with newly registered account', async () => {
    const aiArgs = { page, test }
    const email = 'ailoginuser' + Date.now() + '@mailinator.com'
    const password = 'TestPassword@123'

    // Register new user
    await ai('Click on the Register link', aiArgs)
    await ai(`Enter "John" in the Name field`, aiArgs)
    await ai(`Enter "${email}" in the Email field`, aiArgs)
    await ai(`Enter "${password}" in the Password field`, aiArgs)
    await ai(`Enter "${password}" in the Confirm password field`, aiArgs)
    await ai('Click the Register button', aiArgs)

    // Wait for registration completion
    await page.waitForTimeout(2000)

    // Click continue
    const continueButton = page.locator('a.button-1').filter({ hasText: 'Continue' })
    if (await continueButton.isVisible()) {
      await continueButton.click()
    }

    // Navigate to home
    await page.goto(config.appUrl)

    // Login with registered account
    await ai('Click on the Log in link', aiArgs)
    await ai(`Enter "${email}" in the Email field`, aiArgs)
    await ai(`Enter "${password}" in the Password field`, aiArgs)
    await ai('Click the Log in button', aiArgs)

    // Verify login success
    const isLoggedIn = await ai('Confirm that the "My Account" link is visible', aiArgs)
    expect(isLoggedIn).toBe(true)
  })

  test('🧪 AI: Search and verify product availability', async () => {
    const aiArgs = { page, test }
    const product = testData.products.laptop

    // Search for product
    await ai(`Search for "${product.name}" using the search box`, aiArgs)

    // Verify search results
    const productFound = await ai(`Confirm that "${product.name}" appears in the search results`, aiArgs)
    expect(productFound).toBe(true)
  })

  test('🧪 AI: Add product to cart and verify', async () => {
    const aiArgs = { page, test }

    // Login first
    await ai('Click on the Log in link', aiArgs)
    await ai(`Enter "${config.credentials.email}" in the Email field`, aiArgs)
    await ai(`Enter "${config.credentials.password}" in the Password field`, aiArgs)
    await ai('Click the Log in button', aiArgs)

    // Search for product
    const product = testData.products.laptop
    await ai(`Search for "${product.name}"`, aiArgs)

    // Click on product to view details
    await ai(`Click on the "${product.name}" product link`, aiArgs)

    // Add to cart
    await ai('Click the Add to cart button', aiArgs)

    // Verify success message
    const addedToCart = await ai('Confirm that a success notification appears after adding to cart', aiArgs)
    expect(addedToCart).toBe(true)
  })
})
