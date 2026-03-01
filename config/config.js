import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Load environment-specific .env file
const env = process.env.NODE_ENV || 'dev'
dotenv.config({ path: path.join(__dirname, `.env.${env}`) })
dotenv.config({ path: path.join(__dirname, '.env.example') })

export const config = {
  environment: process.env.ENV || 'dev',
  appUrl: process.env.APP_URL || 'https://demo.nopcommerce.com/',
  credentials: {
    email: process.env.TEST_USER_EMAIL || 'testuser@mailinator.com',
    password: process.env.TEST_USER_PASSWORD || 'Test@12345',
  },
  browser: {
    headless: process.env.HEADLESS === 'true' ? true : false,
    browserType: process.env.BROWSER || 'chromium',
    viewport: {
      width: parseInt(process.env.VIEWPORT_WIDTH || '1920'),
      height: parseInt(process.env.VIEWPORT_HEIGHT || '1080'),
    },
  },
  timeouts: {
    testTimeout: parseInt(process.env.TEST_TIMEOUT || '30000'),
    navigationTimeout: parseInt(process.env.NAVIGATION_TIMEOUT || '30000'),
    aiTimeout: parseInt(process.env.AI_TIMEOUT || '30000'),
  },
  ai: {
    enabled: process.env.ZEROSTEP_ENABLED === 'true' ? true : false,
  },
  logging: {
    debug: process.env.DEBUG === 'true' ? true : false,
    logLevel: process.env.LOG_LEVEL || 'info',
  },
}

export default config
