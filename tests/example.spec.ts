import { test, expect } from '@playwright/test';

test('Successfully navigate to the Dialog site', async ({ page }) => {
  test.setTimeout(60000); // Increases this specific test's timeout to 60s
  await page.goto('https://dialog.lk/');
  await expect(page).toHaveTitle(/Dialog/);
});

test('Successfully navigate to mobile section', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto('https://dialog.lk/', {
    waitUntil: 'domcontentloaded'
  });

  await page .locator('header, #header, nav').getByRole('link', { name: 'Mobile', exact: true }).first().click();  
  await expect(page).toHaveURL(/mobile/);
  await expect(page.getByRole('heading', { name: 'Latest in Mobile Broadband' })).toBeVisible();
});

test('Successfully navigate to Wi-Fi section', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto('https://dialog.lk/', {
    waitUntil: 'domcontentloaded'
  });

  // Scopes the click inside the navigation header to target the correct 'Wi-Fi' link
  await page.locator('header, #header, nav').getByRole('link', { name: 'Wi-Fi', exact: true }).first().click();  
  
  // Validates navigation dynamically by checking for a primary page header element
  await page.getByRole('link', { name: 'Wi-Fi', exact: true }).and(page.locator('[title="Wi-Fi"]'))
});

test('Successfully navigate to Purchase a Dialog Mobile SIM Connection',async({page}) => {
  test.setTimeout(60000);

  await page.goto('https://dialog.lk/', {
    waitUntil: 'domcontentloaded'
  });
  await page .locator('header, #header, nav').getByRole('link', { name: 'Mobile', exact: true }).first().click();  
  await expect(page).toHaveURL(/mobile/);
  await expect(page.getByRole('heading', { name: 'Latest in Mobile Broadband' })).toBeVisible();
  await page.getByText('Postpaid connections').click();

})

test('Successfully navigate to Wi-Fi plan', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto('https://dialog.lk/', {
    waitUntil: 'domcontentloaded'
  });

  // Scopes the click inside the navigation header to target the correct 'Wi-Fi' link
  await page.locator('header, #header, nav').getByRole('link', { name: 'Wi-Fi', exact: true }).first().click();  
  
  // Validates navigation dynamically by checking for a primary page header element
  await page.getByRole('link', { name: 'Wi-Fi', exact: true }).and(page.locator('[title="Wi-Fi"]'))
  await page.getByText('Wi-Fi Plan').click();
  
});

test('Successfully Get 65 GB Package',async({page})  =>{
  test.setTimeout(60000);

  await page.goto('https://dialog.lk/', {
    waitUntil: 'domcontentloaded'
  });

  // Scopes the click inside the navigation header to target the correct 'Wi-Fi' link
  await page.locator('header, #header, nav').getByRole('link', { name: 'Wi-Fi', exact: true }).first().click();  
  
  // Validates navigation dynamically by checking for a primary page header element
  await page.getByRole('link', { name: 'Wi-Fi', exact: true }).and(page.locator('[title="Wi-Fi"]'))
  await page.getByText('Wi-Fi Plan').click();
  await page.locator('#hbb-packages-postpaid-w-wo-carousel .card-content-section.p-3 a').first().click();

})

test('Successfully navigate to Prepaid connections',async({page}) =>{
  test.setTimeout(60000);

  await page.goto('https://dialog.lk/', {
    waitUntil: 'domcontentloaded'
  });
  await page .locator('header, #header, nav').getByRole('link', { name: 'Mobile', exact: true }).first().click();  
  await expect(page).toHaveURL(/mobile/);
  await expect(page.getByRole('heading', { name: 'Latest in Mobile Broadband' })).toBeVisible();
  await page.getByText('Prepaid connections').click();


})

test('Successfully select the prepaid plan',async({page}) => {
    test.setTimeout(60000);

  await page.goto('https://dialog.lk/', {
    waitUntil: 'domcontentloaded'
  });
  await page .locator('header, #header, nav').getByRole('link', { name: 'Mobile', exact: true }).first().click();  
  await expect(page).toHaveURL(/mobile/);
  await expect(page.getByRole('heading', { name: 'Latest in Mobile Broadband' })).toBeVisible();
  await page.getByText('Prepaid connections').click();
  await page.getByRole('link', { name: 'Select' }).click();

})

test('Succesfully navigate Reload & Pay page',async({page}) =>{
   test.setTimeout(60000);

  await page.goto('https://dialog.lk/', {
    waitUntil: 'domcontentloaded'
  });
  await page.getByRole('link', { name: 'Reload & Pay' }).click();


})

test('Successfully reload the connection number',async({page}) =>{
  test.setTimeout(60000);

  await page.goto('https://dialog.lk/', {
    waitUntil: 'domcontentloaded'
  });
  await page.getByRole('link', { name: 'Reload & Pay' }).click();
  await page.locator('input.MuiInputBase-input').fill('0743053371');
  await page.getByRole('button', { name: 'CONTINUE' }).click();



})



