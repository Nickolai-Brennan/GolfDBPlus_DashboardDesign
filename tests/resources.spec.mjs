import {test,expect} from '@playwright/test';
test('Resources search, handbook and calculator',async({page})=>{
 await page.goto('http://localhost:3000/resources.html');
 await expect(page.locator('#resource-count')).toContainText('85 definitions');
 await page.locator('#global-resource-search').fill('RND-001');
 await expect(page.locator('#global-resource-results a').first()).toHaveAttribute('href',/handbook\/generated\/metrics\/RND-001/);
 await page.locator('#global-resource-search').fill('Numerical differentiation');
 await expect(page.locator('#global-resource-results a[href*="mathematics/calculus"]').first()).toBeVisible();
 await expect(page.locator('#handbook-links iframe')).toHaveCount(0);
 await page.locator('#metric-search').fill('RND-001');
 await expect(page.locator('#RND-001')).toBeVisible();
 await page.locator('#handbook-links summary').first().click();
 await expect(page.locator('#handbook-links details[open] iframe')).toBeVisible();
 await expect(page.frameLocator('#handbook-links details[open] iframe').locator('h1').first()).toBeVisible();
 await page.locator('#resource-search').fill('GOLF-006');
 await expect(page.locator('#GOLF-006 output')).toHaveCount(0);
 await page.locator('#GOLF-006 button').click();
 await expect(page.locator('#GOLF-006 output')).toContainText('1.5');
});
