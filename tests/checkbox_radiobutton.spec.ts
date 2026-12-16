import {test}from "@playwright/test"

//*checkbox
test("checkbox",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")
await page.locator('#domain_b').check()
await page.waitForTimeout(3000)
await page.locator('#domain_b').uncheck()
await page.locator('#domain_d').uncheck()
})

//*radiobutton
test("radiobutton",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/radio?sublist=0")
    await page.locator('#attended').check()
     //await page.locator('#attended').uncheck()
})