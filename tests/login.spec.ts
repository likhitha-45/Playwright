import { test } from '@playwright/test';
test('Getting all the elements on site', async({page}) =>
{
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
//console.log("Navigated successfully");
await page.locator("#userEmail").fill("anshika@gmail.com");
await page.locator("#userPassword").fill("Iamking@000");
await page.locator("[value='Login']").click();
//Using network to be idle to load all elements on page
//await page.waitForLoadState('networkidle');
//POM iml=plementation for title keyword
//Using first element to be loaded then all elemets 
const titles=page.locator(".card-body b");
await titles.first().waitFor();
//allTextContents(); Returns an array so it doesnot for element to load because empty array is also expected, so to avoid error we will use either network call to load or until first element to get displayed.
console.log(await titles.allTextContents());
//To get nth element from the list of elements, txtContent is used to get the text of element
console.log(await titles.nth(0).textContent());
await page.pause();
});