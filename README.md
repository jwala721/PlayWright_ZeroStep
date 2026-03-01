# NopCommerce AI Automation Framework

Enterprise-grade test automation framework for NopCommerce using **Playwright** and **Zerostep AI** with professional architecture for development, staging, and production environments.

## 🎯 Features

- **🤖 AI-Powered Testing**: Zerostep AI integration for natural language test automation
- **📄 Page Object Model (POM)**: Clean separation of concerns with reusable page objects
- **🔑 Credential Management**: Environment-based configuration with `.env` files
- **🌍 Multi-Environment Support**: Dev, Staging, and Production configurations
- **📊 Cross-Browser Testing**: Chromium, Firefox, and WebKit support
- **📸 Screenshots & Videos**: Automatic capture on test failure
- **🧪 Comprehensive Test Suite**:
  - User Registration with validation
  - Login and authentication
  - Shopping Cart operations
  - Complete checkout flow
- **📝 Detailed Reporting**: HTML reports with execution history

## 📁 Project Structure

```
NOPCommerceAI/
├── config/
│   ├── config.js              # Environment configuration loader
│   └── testData.js            # Centralized test data
├── pages/
│   ├── BasePage.js           # Base class for all pages
│   ├── HomePage.js           # Home page interactions
│   ├── LoginPage.js          # Login form handling
│   ├── RegistrationPage.js   # Registration form handling
│   └── CartPage.js           # Shopping cart operations
├── tests/
│   ├── registration.test.js   # Registration test cases
│   ├── login.test.js          # Login test cases
│   ├── cart.test.js           # Cart test cases
│   └── checkout.test.js       # Checkout E2E tests
├── .env.example               # Environment variable template
├── .env.dev                   # Development environment config
├── .env.staging               # Staging environment config
├── .env.prod                  # Production environment config
├── playwright.config.js       # Playwright configuration
├── package.json               # Project dependencies
└── README.md                  # This file
```

## 🚀 Quick Start

### 1. Installation

```bash
# Clone or navigate to project directory
cd NOPCommerceAI

# Install dependencies
npm install
```

### 2. Environment Setup

```bash
# Copy .env file template (choose your environment)
cp .env.example .env
# OR for specific environment:
cp .env.dev .env
cp .env.staging .env
cp .env.prod .env

# Update credentials in .env if needed
# TEST_USER_EMAIL=your-email@mailinator.com
# TEST_USER_PASSWORD=your-password
```

### 3. Run Tests

```bash
# Run all tests in development environment
npm test

# Run with visible browser
npm run test:headed

# Run for specific environment
npm run test:dev
npm run test:staging:headed
npm run test:prod

# Run specific test suite
npm run test:registration
npm run test:login
npm run test:cart
npm run test:checkout

# Run in debug/UI mode
npm run test:ui
npm run test:debug

# View test report
npm run report
```

## 🤖 Zerostep AI Integration

This framework combines **Playwright** with **Zerostep AI** for intelligent test automation. Tests use natural language instructions that AI interprets and executes.

### AI Test Example

```javascript
import { ai } from '@zerostep/playwright'

const aiArgs = { page, test }

// Natural language test steps
await ai('Click on the Register link in the navigation menu', aiArgs)
await ai('Enter "John Doe" in the Name field', aiArgs)
await ai('Enter "test@example.com" in the Email field', aiArgs)
await ai('Click the Register button', aiArgs)

// Verify with AI
const isRegistered = await ai(
  'Confirm the "Your registration completed" message is visible',
  aiArgs
)
expect(isRegistered).toBe(true)
```

## 🔐 Environment Configuration

### Environment Variables

| Variable | Default | Purpose |
|----------|---------|---------|
| `ENV` | dev | Active environment |
| `APP_URL` | https://demo.nopcommerce.com/ | Application URL |
| `TEST_USER_EMAIL` | testuser@mailinator.com | Test account email |
| `TEST_USER_PASSWORD` | Test@12345 | Test account password |
| `HEADLESS` | true | Run in headless mode |
| `BROWSER` | chromium | Browser type |
| `TEST_TIMEOUT` | 30000 | Default test timeout (ms) |

### Environment Files

```
.env.dev        ← Development environment
.env.staging    ← Staging/QA environment
.env.prod       ← Production environment
.env            ← Local override (gitignored)
```

## 📋 Test Data Management

All test data is centralized in `config/testData.js`:

```javascript
export const testData = {
  registration: {
    newUser: {
      firstName: 'Saif',
      lastName: 'Araj',
      email: 'saif@mailinator.com',
      password: 'Password123!',
      // ...
    }
  },
  products: {
    laptop: { name: 'Apple MacBook Pro', price: 1800.00 },
    // ...
  },
  // ...
}
```

## 📄 Page Object Model (POM)

Each page class inherits from `BasePage` and encapsulates interactions:

```javascript
import { BasePage } from './BasePage.js'

export class LoginPage extends BasePage {
  constructor(page) {
    super(page)
    this.emailInput = 'input[name="Email"]'
    this.passwordInput = 'input[name="Password"]'
    this.loginButton = 'button:has-text("Log in")'
  }

  async login(email, password) {
    await this.fill(this.emailInput, email)
    await this.fill(this.passwordInput, password)
    await this.click(this.loginButton)
    await this.waitForLoadState()
  }
}
```

## 🧪 Test Execution Strategies

### Strategy 1: Traditional POM
```javascript
await homePage.clickLoginLink()
await loginPage.login(email, password)
expect(await homePage.isUserLoggedIn()).toBeTruthy()
```

### Strategy 2: AI-Powered
```javascript
const aiArgs = { page, test }
await ai('Click on the Log in link', aiArgs)
await ai(`Enter "${email}" in the Email field`, aiArgs)
await ai('Click the Log in button', aiArgs)
const isLoggedIn = await ai('Confirm the My Account link is visible', aiArgs)
expect(isLoggedIn).toBe(true)
```

### Strategy 3: Hybrid (POM + AI)
Combine both approaches for optimal flexibility and robustness.

## 🔄 CI/CD Integration

### GitHub Actions Example

```yaml
- name: Run Tests
  run: npm test

- name: Run Staging Tests
  run: npm run test:staging

- name: Upload Report
  uses: actions/upload-artifact@v3
  with:
    name: playwright-report
    path: playwright-report/
```

## 📊 Reports

Test reports are automatically generated in HTML format:

```bash
npm run report    # Opens report in browser
```

Report includes:
- ✅ Passed/Failed tests
- ⏱️ Execution time
- 📸 Screenshots
- 🎬 Video recordings
- 📋 Test details

## 🛠️ Best Practices

1. **Data-Driven Testing**: Use centralized `testData.js` for all test data
2. **Environment-Specific Config**: Always load correct `.env` file
3. **Page Objects**: All UI interactions through page objects
4. **Reusable Methods**: DRY principle with BasePage utilities
5. **AI for Complex Flows**: Use AI when standard selectors are unreliable
6. **Screenshots**: Enable on failure for debugging
7. **Timeout Management**: Set appropriate timeouts per operation

## 🐛 Troubleshooting

### Tests timeout
- Increase `TEST_TIMEOUT` in `.env`
- Check internet connectivity
- Verify application is responding

### AI commands not working
- Ensure Zerostep API is accessible
- Check page loads completely before AI commands
- Use clear, precise natural language

### Selector issues
- Use page inspector to verify selectors
- Use AI-powered approach instead
- Update selectors in page objects

## 📚 Related Documentation

- [Playwright Docs](https://playwright.dev/)
- [Zerostep AI Docs](https://www.zerostep.com/)
- [NopCommerce](https://www.nopcommerce.com/)

## 👥 Contributing

1. Follow POM structure for new pages
2. Use existing page objects before creating new ones
3. Add test data to `testData.js`
4. Update this README with new features
5. Ensure all tests pass before committing

## 📝 License

ISC

## ✉️ Support

For issues or questions about the framework, refer to the configuration files and test examples.

---

**Happy Testing! 🎉**
