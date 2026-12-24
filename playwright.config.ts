import { defineConfig, devices, undefineddevices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  timeout: 60000, //test timeout
  globalTimeout: 360000, //Global timeout
  expect:{
    timeout: 7500 
  },
  use:{
    actionTimeout: 10000, // each action timeout
    navigationTimeout: 7500
  },

  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 1,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'safari',
      use: {
        browserName: 'webkit',
        headless: false,
        trace: 'on',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        ...devices['iPhone 11'] // For mobile specific testing
      }
    },
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        headless: false,
        //viewport:{width:720 , height:720}, //Window size
        ignoreHTTPSErrors:true, //SSL Certification
        permissions:['geolocation'], //allow location popup
        trace: 'on',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure', //record trace for each test, but remove it when test successed.
      }
    }
  ]
});
