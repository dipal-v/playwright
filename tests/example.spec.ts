import { test, expect } from '@playwright/test';
import methods  from './reuse/methods';

test('search by value and validate', async ({ page }) => {
  await page.goto('https://www.vivastreet.co.uk/');
  await methods.homepageAcceptCookies(page);
  await methods.homepageSelectCategory(page, 'Escorts and Massages');
  await methods.adultAgree(page);
  await methods.searchpageEnterSelection(page);
  await methods.rateRangeSelection(page);
  await methods.getPriceOfEachElementnCompare(page);
});

test('search drivers and validate all drivers appear', async ({ page }) => {
  await page.goto('https://www.vivastreet.co.uk/');
  await methods.homepageAcceptCookies(page);
  await methods.homepageSelectCategory(page, 'Job Vacancies');
  await methods.searchJobByText(page);
  await methods.validateAllJobsAreDriver(page);
});


