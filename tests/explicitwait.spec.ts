import {test} from "@playwright/test"

test("method1",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator('//input[@type="text"]').fill("shoes")
    
    //*wait for text 
    await page.locator('//div[@class="s-suggestion s-suggestion-ellipsis-direction"]',{hasText:"sho"}).waitFor()

    let result=await page.locator('//div[@class="s-suggestion s-suggestion-ellipsis-direction"]').allTextContents()

    console.log(result);
})
// *wait for selector
test("wait for selector",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    // await page.waitForSelector("#user-name")
})

//* page based waits
test.only("page based wait",async({browser})=>{
    let context=await browser.newContext()
    let page=await context.newPage()
    await page.goto("https://demoapps.qspiders.com/ui/browser/newTab?sublist=1")

    // wait for event
    let [page1]=await Promise.all([page.waitForEvent('popup'),page.locator("(//button[text()='view more'])[1]").click()])
    
    //  wait for loadstate
    await page1.waitForLoadState("load")
    await page1.locator("//button[text()='Add to Cart']").click()
})  