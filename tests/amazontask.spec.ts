import {test} from "@playwright/test"

test("method1",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator('//input[@type="text"]').fill("shoes for men formal")
    
    //*wait for text 
    await page.locator('//div[@class="s-suggestion s-suggestion-ellipsis-direction"]',{hasText:"shoes for men formal black"}).waitFor()

    let result=await page.locator('//div[@class="s-suggestion s-suggestion-ellipsis-direction"]').allTextContents()

    console.log(result)
})