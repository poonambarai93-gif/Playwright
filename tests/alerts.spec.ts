import {test} from "@playwright/test"

test("alerts",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on("dialog",async(dialog)=>{
        await dialog.dismiss()
    })
    await page.locator('#alertBtn').click()
    await page.locator('#confirmBtn').click()
    await page.locator('#promptBtn').click()
})

test("alerts1",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.once("dialog",async(dialog)=>{
        await dialog.accept()
    })
    await page.locator('#alertBtn').click()

    page.once("dialog",async(dialog)=>{
        await dialog.dismiss()
    })
    await page.locator('#confirmBtn').click()

     page.once("dialog",async(dialog)=>{
        await dialog.accept("john")
    })
    await page.locator('#promptBtn').click()
})
