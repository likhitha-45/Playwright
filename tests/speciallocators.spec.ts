import { expect, test } from '@playwright/test';
test('Playwright special locators', async({page}) =>
{
    /* entire test should run in 60sec
    test.setTimeout(60000); */
    //This is for expect assertions
    const slowExpect=expect.configure({timeout:7000});
    //This is for testlevel
    //page.setDefaultTimeout(9000);
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    /*getByLabel is used for Radio, checkbox and dropdown, you can either use click or check to select radio or checkbox both works in the same way */
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByLabel("Employed").check();
    await page.getByPlaceholder("Password").fill("Likhitha@1")
    //as you have more buttons u r filtering it with name else button.click() is fine
    await page.getByRole("button", {name:"submit"}).click();
    //await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    //use waits to validate the text, 5sec default time for except assertions, you canoverride the time with timeout (This is at step level; you can use at global level as well by changing in config.ts)
    //await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout:7_000}); ->step level
    await slowExpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();
    /*anchor tag*/
    await page.getByRole("link", {name:"shop"}).click();
    /*If you are aware of product name you are going to add to cart you can simply use filter if it is unique else you can iterate and break*/
    await page.locator("app-card").filter({hasText:"Nokia Edge"}).getByRole("button").click();
    await page.pause();
   });