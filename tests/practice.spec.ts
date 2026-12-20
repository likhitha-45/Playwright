import { test } from '@playwright/test';
test('Getting all the elements on site', async({page}) =>
{
const productName="ZARA COAT 3";
const products=page.locator(".card-body");
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
//console.log("Navigated successfully");
await page.locator("#userEmail").fill("anshika@gmail.com");
await page.locator("#userPassword").fill("Iamking@000");
await page.locator("[value='Login']").click();
await page.waitForLoadState('networkidle');
const titles=await page.locator(".card-body b").allTextContents();
console.log(titles);
const count= await products.count();
for(let i=0; i<count; i++){
if(await products.nth(i).locator("b").textContent()===productName){
   await products.nth(i).locator("text= Add To Cart").click();
   break;
}
}
await page.pause();
});