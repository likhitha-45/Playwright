import { expect, test } from '@playwright/test';

test('Amazon - Search iPhone 18 Pro Max and Add first item to cart', async ({ page }) => {
    const slowExpect = expect.configure({ timeout: 7000 });
    test.setTimeout(60000);
    await page.goto("https://www.amazon.in/");
    //Login
    await page.getByRole("link", {name:"Hello, sign in"}).click();
    await page.getByLabel("Enter mobile number or email").fill("6302083598");
    await page.getByRole("button",{name:"Continue"}).click();
    //Click escape to remove popup
    await page.keyboard.press("Escape");
    //wait one sec to oad page after clicking on escape, so you can perform an action
    await page.waitForTimeout(1000);
    await page.getByRole("link",{name:"Enter your password"}).click();
    await page.locator("#ap_password").fill("Likhitha@98");
    await page.getByRole("button",{name: "Sign in"}).click();

    await page.getByPlaceholder("Search Amazon.in").fill("iphone 18 pro max");
    await page.locator("#nav-search-submit-button").click();

    //const firstItem = page.locator("[data-component-type='s-search-result']").first();
    //await firstItem.getByRole("link").first().click();

    const [newPage] = await Promise.all([
    page.context().waitForEvent('page'),
    //We have so many links-Image, Title, Ratings button so clicks first element that is photo after fetching first element
    page.locator("[data-component-type='s-search-result']").first().getByRole("link").first().click()
]);

    await newPage.getByRole("button",{name:"Add to Cart"}).click();
    await page.pause();
});