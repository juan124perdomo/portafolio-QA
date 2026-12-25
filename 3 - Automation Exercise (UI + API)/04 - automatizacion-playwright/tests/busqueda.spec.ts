import {test,expect} from '@playwright/test';

test('Busqueda de producto', async ({page}) => {
    await page.goto("https://automationexercise.com/products");
    await page.locator('input#search_product').fill('Blue Top');
    await page.locator('button#submit_search').click();
    await expect(page.getByText("Searched Products")).toBeVisible();
    await expect(page.locator(".productinfo p")).toHaveText("Blue Top");
});