// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from 'dotenv';
import path from 'path';
// Which environment? Set TEST_ENV=qa or TEST_ENV=staging. Default: qa
const testEnv = process.env.TEST_ENV || 'qa';
dotenv.config({ path: path.resolve(__dirname, `.env.${testEnv}`), quiet: true });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [['list'], ['html']],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL: tests write page.goto('/') and Playwright adds this address in front */
    baseURL: process.env.BASE_URL,

    /* SauceDemo uses data-test="..." so getByTestId() finds it */
    testIdAttribute: 'data-test',


    /* Evidence when a test fails */
    trace: 'retain-on-failure',      // full replay of the failed test
    screenshot: 'only-on-failure',   // picture at the moment it failed
    video: 'retain-on-failure',      // video of the failed test

    /* Show the browser on my laptop, hide it on CI (CI has no screen) */
    headless: !!process.env.CI,

    /* Slow down on my laptop to watch; full speed on CI */
    launchOptions: { slowMo: process.env.CI ? 0 : 1000 },
  },

  /* Configure projects for major browsers */
  projects: [
    /* 1. Runs first: log in once and save the pass */
    {
      name: 'setup',
      testMatch: /.*\.setup\.js/,
    },

    /* 2. Real tests: start already logged in */
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },

    /* Turned off while learning, so each test runs only once (in Chrome).
       To turn on again: select the lines below and press Ctrl + / */
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

