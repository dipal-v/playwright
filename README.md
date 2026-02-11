### Prerequisites

This is an example of how to list things you need to use the software and how to install them.
* npm
  ```sh
  npm install npm@latest -g
  ```

### Installation

1. Clone the repo:
   ```sh
   git clone https://github.com/your-organization/kiwii-e2e-tests.git
   ```
2. Install NPM packages:
   ```sh
   npm i
   ```
3. Install Playwright packages:
   ```sh
   npx playwright install
   ```   

### Execution

Local: npm run test

CI:

Make this changes to playwright.config.ts
export default defineConfig({
  timeout: 60_000,

  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,

  reporter: [
    ['html'],
    ['junit', { outputFile: 'results.xml' }]
  ],

  use: {
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry'
  }
});

Triggers:
Push to main

Pull requests targeting main