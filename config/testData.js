export const testData = {
  // User Registration Data
  registration: {
    newUser: {
      firstName: 'Saif',
      lastName: 'Araj',
      email: 'saif' + Date.now() + '@mailinator.com',
      password: 'Password123!',
      confirmPassword: 'Password123!',
      company: 'AXSOS Academy',
      address: 'Walaja Street',
      city: 'Bethlehem',
      state: 'Palestine',
      zipCode: '00970',
      country: 'United States',
      phone: '8568999998',
      dateOfBirth: {
        day: '6',
        month: 'November',
        year: '1994',
      },
    },
    invalidEmail: 'invalidemail',
    mismatchPassword: 'Different@123',
  },

  // Product Data
  products: {
    laptop: {
      name: 'Apple MacBook Pro',
      sku: 'APPLE-MB001',
      price: 1800.00,
    },
    phone: {
      name: 'Samsung Series 9',
      sku: 'SAMSUNG-S9',
      price: 1360.00,
    },
    shoes: {
      name: 'Nike Blazer Low Profile',
      sku: 'NIKE-BLP001',
      price: 110.00,
    },
  },

  // Cart Data
  cart: {
    shippingMethod: 'Ground Shipping ($0.00)',
    paymentMethod: 'Credit Card',
  },

  // Selectors (for fallback)
  selectors: {
    registerButton: 'a.ico-register',
    loginButton: 'a.ico-login',
    logoutButton: 'a.ico-logout',
    searchBox: 'input#small-searchterms',
    cartIcon: 'span.cart-label',
  },

  // Timeouts
  timeouts: {
    default: 30000,
    short: 5000,
    long: 60000,
  },

  // Test environment URLs
  urls: {
    dev: 'https://demo.nopcommerce.com/',
    staging: 'https://staging-demo.nopcommerce.com/',
    prod: 'https://demo.nopcommerce.com/',
  },
}

export default testData
