import { test, expect } from '@playwright/test'
import { createRequire } from 'module'
const require = createRequire(import.meta.url)
const { ai } = require('@zerostep/playwright')
import { config } from '../config/config.js'
import { testData } from '../config/testData.js'
import { HomePage } from '../pages/HomePage.js'
import { LoginPage } from '../pages/LoginPage.js'

test.describe('Login - Traditional POM + AI Hybrid Tests', () => {
  let homePage
  let loginPage

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page)
    loginPage = new LoginPage(page)
    await homePage.navigateToHome()
  })

  test('✅ Traditional: Login with valid credentials', async ({ page }) => {
    await homePage.clickLoginLink()
    await loginPage.login(config.credentials.email, config.credentials.password)
    expect(await homePage.isUserLoggedIn()).toBeTruthy()
  })

  test('❌ Traditional: Login with invalid credentials', async ({ page }) => {
    await homePage.clickLoginLink()
    await loginPage.login('invalid@test.com', 'wrongpassword')
    expect(await loginPage.isErrorMessageVisible()).toBeTruthy()
  })

  test('🧪 AI: Login with remember me', async ({ page }) => {
    const aiArgs = { page, test }

    // Click login link
    await ai('Click on the Log in link in the header', aiArgs)

    // Enter credentials and check remember me
    await ai(`Enter "${config.credentials.email}" in the Email field`, aiArgs)
    await ai(`Enter "${config.credentials.password}" in the Password field`, aiArgs)
    await ai('Check the Remember me checkbox', aiArgs)
    await ai('Click the Log in button', aiArgs)

    // Verify login was successful
    const isLoggedIn = await ai('Confirm that the "My Account" option is visible in the menu', aiArgs)
    expect(isLoggedIn).toBe(true)
  })

  test('🧪 AI: Logout from account', async ({ page }) => {
    const aiArgs = { page, test }

    // First login
    await ai('Click on the Log in link', aiArgs)
    await ai(`Enter "${config.credentials.email}" in the Email field`, aiArgs)
    await ai(`Enter "${config.credentials.password}" in the Password field`, aiArgs)
    await ai('Click the Log in button', aiArgs)

    // Then logout
    await ai('Click on the Log out link', aiArgs)

    // Verify logout
    const isLoggedOut = await ai('Confirm that the "Log in" link appears in the header', aiArgs)
    expect(isLoggedOut).toBe(true)
  })
})
