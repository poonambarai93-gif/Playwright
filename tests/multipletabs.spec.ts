import {test}from "@playwright/test"

test("multiple tabs",async({browser})=>{
    let context=await browser.newContext()
    let page=await context.newPage()
    await page.goto("https://www.redbus.in/")

    let[page1]=await Promise.all([page.waitForEvent('popup'),
        page.locator('//a[text()="About us"]').click()])

        await page1.waitForLoadState()

    let[page2]=await Promise.all([page1.waitForEvent('popup'),
        page1.locator('//a[text()="Help"]').click()])

    await page2.waitForLoadState()
    
     let[page3]=await Promise.all([page2.waitForEvent('popup'),
        page2.locator('//a[text()="Bookings"]').click()])

    await page3.waitForLoadState()
    await page3.waitForTimeout(3000)
    await page3.bringToFront()
    await page3.waitForTimeout(5000)
    
})