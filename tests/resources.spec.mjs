import {test,expect} from '@playwright/test';
test('Resources search, handbook and calculator',async({page})=>{
 await page.goto('http://localhost:3000/resources.html');
 await expect(page.locator('#resource-count')).toContainText('85 definitions');
 await page.locator('#global-resource-search').fill('RND-001');
 await page.locator('#global-resource-results a').first().click();
 await expect(page.locator('#RND-001')).toBeVisible();
 await page.locator('#handbook-links summary').first().click();
 await expect(page.locator('#handbook-links details[open] pre')).toBeVisible();
 await page.locator('#resource-search').fill('GOLF-006');
 await page.locator('#GOLF-006 button').click();
 await expect(page.locator('#GOLF-006 output')).toContainText('1.5');
});
