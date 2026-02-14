const {test, expect} = require('@playwright/test');
 
test("Login into The Application", async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.waitForTimeout(3000)
    const title=await page.title()
    // we need to add await on every line
    // we r creating variable called title and assigning value to it and in the next line we r calling that title and title is sting valriable
    await expect(title==="OrangeHRM").toBeTruthy()
    // includes is jav script method so we need to add playwright method to compare if its true or not
    await expect(title.includes("Orange")).toBeTruthy() 
    // tocontain is playwright , if we use playwright method then we need to another playwright method
    await expect(title).toContain("Orange")
    // in this line we r checking title is the same text or not
    await expect(page).toHaveTitle("OrangeHRM")
    await page.locator("//input[@name='username']").fill("Admin")
    await page.locator("//input[@name='password']").fill("admin123")
    await page.locator("//button[@type='submit']").click()
    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
})
 

 