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

Scenarios:

-- I automated a search on specific geolocation & price range and validated adverts with only that price range showsup on search.
-- In my view it is very important as any user will choose the best fit within their budget and this functionality should be in maximum use so it is most important.
-- I also automated a job search of driver and validated only driver adverts should show up assuming each category represents an incomestream an as a business which spends money on creation + maintain all these webpages must be looking to maximise income from each categorty to at least return of investment level as it is a profit making business and all revenue streams are important.
-- I did not create page object as they were optional. In method creation, I demonstrated different ways to select locators, professional ways of synchronisation(waits), parameterized and non parameterized methods.
-- I also demonstrated a good understanding of DOM structure, selected particular values of all child elements of a parent element and put validations which are business critical in my view.
-- I deliberately did not create any scenario of register and post as I did not want production to be filled with dummy data and also with understanding that automation runs trying to login multiple times with machine speed and not human may be detected as spam and my ip may be blocked.

