import { expect, type Page } from '@playwright/test';
export default {
       
            //test data to fill in for this page

        
            //method to fill in data
                 async homepageAcceptCookies(page: Page){
                    await page.getByRole('button', { name: 'Accept All' }).click();
                 },

                 async homepageSelectCategory(page: Page, categoryLabel: string){
                    await page.locator('#vs-cat-dropdown-1').click();
                    await page.waitForLoadState('networkidle');
                    await page.selectOption('#vs-cat-dropdown-1', { label: categoryLabel });
                    await page.getByRole('button', { name: 'Search' }).click();
                 },
                 async adultAgree(page:Page){
                    await page.getByRole('button', { name: 'I Agree'}).click();
                    await page.waitForLoadState('networkidle');
                 },

                 async searchpageEnterSelection(page: Page){
                    page.locator('#geosearch_text').fill('IG2');
                    await page.locator('a.ui-corner-all span.highlight').nth(0).click();
                    await page.locator('#vs_geo_radius').click();
                    await page.waitForTimeout(3000);
                    await page.selectOption('#vs_geo_radius', { label: '30 miles'});
                    await page.waitForLoadState('networkidle')
                },
                
                async rateRangeSelection(page: Page){
                    await page.locator('#vs_searchform_rates_range_min').click();
                    await page.selectOption('#vs_searchform_rates_range_min', { label: '30'});
                    await page.locator('#vs_searchform_rates_range_max').click();
                    await page.selectOption('#vs_searchform_rates_range_max', { label: '50'});
                    await page.waitForLoadState('networkidle');
                    await page.getByRole('button', { name: 'Search' }).click();
                    
                },

                async getPriceOfEachElementnCompare(page:Page){
                    //fetching all incall rates on the page
                    const incallRates = page.locator('ul.list.search-gallery-adult li.classified .clad__rate',{ hasText: 'incall' });

                    const totalIncallRates = await incallRates.count();
                    //Iterates through each incall rate, converts to integer and validate with search input
                    for (let i = 0; i < totalIncallRates; i++) {
                        const rate = incallRates.nth(i);

                        const incallRateText = await rate
                        .locator('span')
                        .filter({ hasNotText: 'incall' })
                        .innerText();

                        const text = incallRateText;

                        // extract digits safely
                        const incallRateNumber = Number(text.match(/\d+/)?.[0]);
                        console.log(incallRateNumber)
                        expect(Number.isInteger(incallRateNumber)).toBeTruthy();
                        expect(incallRateNumber).toBeGreaterThanOrEqual(30);
                        expect(incallRateNumber).toBeLessThanOrEqual(50);
                    }
                },
                
                async searchJobByText(page: Page){
                    await expect(page.locator('#vs_search_keywords')).toBeVisible();
                    await page.locator('#vs_search_keywords').fill('driver');
                    await page.locator('#search-button').click();
                    await page.getByTestId('h1ResultsSummary').isVisible();
                },

                async validateAllJobsAreDriver(page:Page){
                    const adsTitle = page.locator('h2');

                    const numberOfAds = await adsTitle.count();

                    for (let i = 0; i < numberOfAds; i++) {
                    const text = await adsTitle.nth(i).innerText();
                    expect(text.toLowerCase()).toContain('driver');
                    }
                }

                
                
                
}